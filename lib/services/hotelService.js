
/*
  HOTEL SERVICE  (dummy data today, API tomorrow)

    searchHotels(params) -> { items: Hotel[], meta }

  params (cleaned by parseHotelParams):
    { city, checkin, checkout, rooms, adults, children, hotel, type }
  Replace the body with fetch() later and keep the returned shape.
*/

import data from "../data/hotelResults.json";
import { formatCompact } from "../utils/timeUtils";
import { fromISODate, toISODate } from "../utils/dateHelpers";
import { addDays, daysBetween, first, hashString, resolveISODate, seeded, toInt } from "../utils/searchHelpers";

export const HOTEL_TYPES = ["top", "luxury", "budget", "homestay", "resort", "apartment", "guesthouse"];

const cityNames = Object.keys(data.cities);

// "new delhi" / "Bangalore" / "goa" -> canonical key in data.cities (or null)
const resolveCity = (value) => {
    const text = String(value ?? "").trim().toLowerCase();
    if (!text) return null;
    const alias = data.aliases[text];
    if (alias) return alias;
    return cityNames.find((name) => name.toLowerCase() === text) ?? null;
};

export const parseHotelParams = (query = {}) => {
    const rawCity = String(first(query.city) ?? "").trim();
    const checkin = resolveISODate(query.checkin);
    const nextDay = toISODate(addDays(fromISODate(checkin), 1));
    let checkout = resolveISODate(query.checkout, nextDay);
    if (checkout <= checkin) checkout = nextDay;

    const type = String(first(query.type) ?? "").toLowerCase();

    return {
        city: rawCity || "Goa",
        checkin,
        checkout,
        rooms: Math.max(1, toInt(first(query.rooms), 1)),
        adults: Math.max(1, toInt(first(query.adults), 2)),
        children: Math.max(0, toInt(first(query.children), 0)),
        hotel: String(first(query.hotel) ?? ""),
        type: HOTEL_TYPES.includes(type) ? type : "",
    };
};

const roundTo = (value, step) => Math.round(value / step) * step;

const buildHotel = (template, cityKey, city, area, params, nights, index) => {
    const seed = `${cityKey}-${template.id}`;
    const pricePerNight = Math.max(500, roundTo(template.basePrice * city.factor * (0.9 + (hashString(seed) % 25) / 100), 50));
    const discount = [0, 0, 10, 15, 20, 25, 30][hashString(`${seed}d`) % 7];
    const originalPrice = discount ? roundTo(pricePerNight / (1 - discount / 100), 50) : null;
    const rating = Math.min(5, Math.round((template.rating + ((hashString(`${seed}r`) % 5) - 2) / 20) * 10) / 10);
    const reviews = Math.round(template.reviews * (0.7 + (hashString(`${seed}v`) % 6) / 10));
    const amenities = template.amenities;

    return {
        id: `${cityKey.toLowerCase()}-${template.id}`,
        name: template.namePattern.replace("{city}", cityKey).replace("{area}", area),
        city: cityKey,
        area,
        location: `${area}, ${cityKey}`,
        stars: template.stars,
        propertyType: template.propertyType,
        rating,
        ratingLabel: rating >= 4.5 ? "Excellent" : rating >= 4 ? "Very Good" : rating >= 3.5 ? "Good" : "Average",
        reviews,
        reviewsLabel: formatCompact(reviews),
        amenities,
        pricePerNight,
        originalPrice,
        discountPercent: discount,
        nights,
        totalPrice: pricePerNight * nights * params.rooms,
        freeCancellation: hashString(`${seed}c`) % 3 !== 0,
        distanceFromCenterKm: seeded(`${seed}k`, 1, 14) / 2,
        images: [], // gallery for the details page (API gives real URLs)
        image: null, // card photo URL - set from your API / own images
        badge: index === 0 ? "Best Seller" : null,
        currency: "INR",
    };
};

export async function searchHotels(params) {
    const cityKey = resolveCity(params.city);
    const nights = Math.max(1, daysBetween(fromISODate(params.checkin), fromISODate(params.checkout)));

    if (!cityKey) {
        return { items: [], meta: { total: 0, nights, city: params.city, cityFound: false, amenityLabels: data.amenityLabels } };
    }

    const city = data.cities[cityKey];
    const items = data.templates
        .map((template, i) => buildHotel(template, cityKey, city, city.areas[i % city.areas.length], params, nights, i))
        .sort((a, b) => b.rating * Math.log(b.reviews) - a.rating * Math.log(a.reviews))
        .map((hotel, i) => ({ ...hotel, badge: i === 0 ? "Best Seller" : null }));

    return {
        items,
        meta: {
            total: items.length,
            nights,
            city: cityKey,
            state: city.state,
            cityFound: true,
            amenityLabels: data.amenityLabels,
        },
    };
}

/* ---------- details page ---------- */

const ROOM_TYPES = [
    { id: "standard", name: "Standard Room", factor: 1, size: "220 sq ft", beds: "1 Queen bed", sleeps: 2 },
    { id: "deluxe", name: "Deluxe Room", factor: 1.25, size: "280 sq ft", beds: "1 King bed", sleeps: 2 },
    { id: "premium", name: "Premium Room with View", factor: 1.55, size: "340 sq ft", beds: "1 King bed", sleeps: 3 },
    { id: "family", name: "Family Suite", factor: 1.95, size: "480 sq ft", beds: "2 Queen beds", sleeps: 4 },
];

const roundTo50 = (value) => Math.round(value / 50) * 50;

// id = "<city>-<template id>" e.g. "goa-h03"; stay details come from the query string
// API later: replace the body with fetch(`/api/hotels/${id}?checkin=...`) and keep the returned shape.
export async function getHotelById(id, query = {}) {
    const [cityPart] = String(id).split("-");
    const params = parseHotelParams({ ...query, city: cityPart });
    const { items, meta } = await searchHotels(params);

    const hotel = items.find((item) => item.id === id);
    if (!hotel) return null;

    const rooms = ROOM_TYPES.map((room) => {
        const price = roundTo50(hotel.pricePerNight * room.factor);
        return {
            ...room,
            price,
            originalPrice: hotel.originalPrice ? roundTo50(hotel.originalPrice * room.factor) : null,
            includes: [
                hotel.amenities.includes("breakfast") ? "Breakfast included" : "Breakfast available (extra)",
                hotel.freeCancellation ? "Free cancellation" : "Non-refundable",
                "Free WiFi",
            ],
        };
    });

    return {
        hotel,
        params,
        rooms,
        amenityLabels: meta.amenityLabels,
        description: `${hotel.name} is a ${hotel.stars}-star ${hotel.propertyType} in ${hotel.area}, ${hotel.city}, about ${hotel.distanceFromCenterKm} km from the city centre. Rated ${hotel.rating} (${hotel.ratingLabel}) by ${hotel.reviewsLabel} guests, it offers comfortable rooms, friendly service and easy access to local sights, food and transport.`,
        highlights: [
            `${hotel.distanceFromCenterKm} km from city centre`,
            hotel.freeCancellation ? "Free cancellation on select rooms" : "Pay-now rates, no cancellation",
            hotel.amenities.includes("breakfast") ? "Breakfast available" : "Cafes nearby",
            "24-hour front desk",
        ],
        policies: [
            { title: "Check-in / Check-out", text: "Check-in from 2:00 PM. Check-out until 12:00 PM. Early check-in and late check-out are subject to availability." },
            { title: "Cancellation", text: hotel.freeCancellation ? "Free cancellation up to 48 hours before check-in. After that, the first night is charged." : "This booking is non-refundable and cannot be changed after confirmation." },
            { title: "ID proof", text: "All guests must carry a valid government photo ID. Foreign nationals need a passport and visa." },
            { title: "Children and extra beds", text: "Children up to 5 years stay free using existing beds. Extra beds are available on request for a fee." },
        ],
        nearby: [hotel.area, `${hotel.city} Railway Station`, `${hotel.city} Airport`, "Main Market"].map((name, index) => ({
            name,
            distance: `${(0.6 + index * 2.3 + (hashString(name) % 5) / 10).toFixed(1)} km`,
        })),
    };
}



// Temporary function for Next.js static export
// export function getAllStaticHotelIds() {
//     const ids = new Set();

//     data.hotels.forEach((hotel) => {
//         ids.add(String(hotel.id));
//     });

//     return [...ids].map((id) => ({ id }));
// }