// /*
//   FLIGHT SERVICE  (dummy data today, API tomorrow)

//   The pages only call the functions exported here. When your API is ready, replace the
//   body of each function with a fetch() call and keep the returned shape the same:

//     searchFlights(params)   -> { items: Flight[], meta }
//     getFareCalendar(params) -> [{ iso, price }]

//   params (already cleaned by parseFlightParams below):
//     { trip, from, to, depart, return, legs, adults, children, infants, cabin }
// */

// import data from "../data/flightResults.json";
// import airports from "../constants/airports.json";
// import { fromISODate, startOfToday, toISODate } from "../utils/dateHelpers";
// import { toClock, toMinutes } from "../utils/timeUtils";
// import {
//     addDays,
//     first,
//     hashString,
//     resolveISODate,
//     toInt,
// } from "../utils/searchHelpers";

// const CABINS = ["Economy", "Premium Economy", "Business", "First Class"];
// const CABIN_PRICE = { Economy: 1, "Premium Economy": 1.45, Business: 2.6, "First Class": 3.8 };
// const CHECKIN_BAG = { "Premium Economy": "20 kg", Business: "30 kg", "First Class": "40 kg" };
// const EXTRA_MINUTES_PER_STOP = 150;

// const airportByCode = new Map(airports.map((airport) => [airport.code, airport]));
// const airlineByCode = new Map(data.airlines.map((airline) => [airline.code, airline]));

// export const getAirport = (code) => airportByCode.get(code) ?? null;

// /* ---------- read + clean the URL ---------- */

// const knownCode = (value, fallback) => {
//     const code = String(first(value) ?? "").toUpperCase();
//     return airportByCode.has(code) ? code : fallback;
// };

// export const parseFlightParams = (query = {}) => {
//     const requested = first(query.trip);
//     const trip = ["oneway", "roundtrip", "multicity"].includes(requested) ? requested : "oneway";

//     // multicity: legs=DEL-BOM-2026-11-12,BOM-GOI-2026-11-14
//     const legs =
//         trip === "multicity"
//             ? String(first(query.legs) ?? "")
//                   .split(",")
//                   .map((text) => text.split("-"))
//                   .filter((part) => part.length >= 5)
//                   .map(([from, to, ...date]) => ({
//                       from: knownCode(from, "DEL"),
//                       to: knownCode(to, "BOM"),
//                       date: resolveISODate(date.join("-")),
//                   }))
//             : [];

//     const lead = legs[0];
//     const from = lead ? lead.from : knownCode(query.from, "DEL");
//     let to = lead ? lead.to : knownCode(query.to, "BOM");
//     if (to === from) to = from === "BOM" ? "DEL" : "BOM";

//     const depart = lead ? lead.date : resolveISODate(query.depart);
//     const returnDate =
//         trip === "roundtrip" && first(query.return) ? resolveISODate(query.return, depart) : null;

//     const cabin = CABINS.includes(first(query.cabin)) ? first(query.cabin) : "Economy";
//     const adults = toInt(query.adults, 1, 1, 9);

//     return {
//         trip,
//         from,
//         to,
//         depart,
//         return: returnDate && returnDate >= depart ? returnDate : null,
//         legs,
//         adults,
//         children: toInt(query.children, 0, 0, 9),
//         infants: toInt(query.infants, 0, 0, adults),
//         cabin,
//         airline: first(query.airline) ? String(first(query.airline)).toUpperCase() : null,
//     };
// };

// /* ---------- dummy price / time logic ---------- */

// const getRoute = (fromCode, toCode) => {
//     const from = getAirport(fromCode);
//     const to = getAirport(toCode);
//     const international = from.country !== to.country;
//     const key = [fromCode, toCode].sort().join("-");
//     const known = data.routes[key];
//     if (known) return { ...known, key, international };

//     // not in the JSON: invent stable numbers from the route code
//     const seed = hashString(key);
//     return international
//         ? { key, international, baseFare: 12000 + (seed % 27) * 1000, durationMinutes: 200 + (seed % 40) * 10 }
//         : { key, international, baseFare: 2800 + (seed % 29) * 100, durationMinutes: 70 + (seed % 12) * 10 };
// };

// // Fares go up close to the travel date, on Fri/Sun, and vary a little day to day
// const dateFactor = (date, routeKey) => {
//     const days = Math.round((date - startOfToday()) / 86400000);
//     let factor = 1;
//     if (days < 3) factor += 0.22;
//     else if (days < 7) factor += 0.1;
//     else if (days > 45) factor -= 0.05;
//     if (date.getDay() === 0 || date.getDay() === 5) factor += 0.08;
//     factor += ((hashString(`${toISODate(date)}${routeKey}`) % 13) - 6) / 100;
//     return factor;
// };

// const eligibleTemplates = (international) =>
//     data.templates.filter((template) =>
//         international
//             ? template.scope === "international" || template.scope === "both"
//             : template.scope === "domestic" || template.scope === "both"
//     );

// const priceFor = (template, route, date, cabin) =>
//     Math.round((route.baseFare * template.priceFactor * dateFactor(date, route.key) * CABIN_PRICE[cabin]) / 10) * 10;

// const buildFlight = (template, route, params, date) => {
//     const durationMinutes =
//         Math.round((route.durationMinutes * template.durationFactor + template.stops * EXTRA_MINUTES_PER_STOP) / 5) * 5;
//     const departMinutes = toMinutes(template.departs);
//     const arriveAbsolute = departMinutes + durationMinutes;
//     const from = getAirport(params.from);
//     const to = getAirport(params.to);
//     const economy = params.cabin === "Economy";

//     const amenities = [];
//     const meal = economy ? template.meal : "Free Meal";
//     if (meal) amenities.push({ id: "meal", label: meal });
//     amenities.push({ id: "cabin", label: `${template.cabinBag} Cabin` });
//     amenities.push({ id: "checkin", label: `${CHECKIN_BAG[params.cabin] ?? template.checkinBag} Check-in` });

//     return {
//         id: `${template.number.replace(/\s/g, "")}-${params.from}-${params.to}-${toISODate(date)}`,
//         airline: airlineByCode.get(template.airline),
//         flightNumber: template.number,
//         from: { code: from.code, city: from.city, airport: from.name },
//         to: { code: to.code, city: to.city, airport: to.name },
//         date: toISODate(date),
//         departs: template.departs,
//         arrives: toClock(arriveAbsolute),
//         arrivalDayOffset: Math.floor(arriveAbsolute / 1440),
//         departMinutes,
//         arriveMinutes: arriveAbsolute % 1440,
//         durationMinutes,
//         stops: template.stops,
//         stopLabel: template.stops === 0 ? "Non-stop" : template.stops === 1 ? "1 Stop" : `${template.stops} Stops`,
//         price: priceFor(template, route, date, params.cabin),
//         currency: "INR",
//         cabin: params.cabin,
//         amenities,
//         badge: null,
//     };
// };

// const lowestFare = (route, date, cabin) =>
//     Math.min(...eligibleTemplates(route.international).map((template) => priceFor(template, route, date, cabin)));

// /* ---------- public API ---------- */

// export async function searchFlights(params) {
//     const date = fromISODate(params.depart);
//     const route = getRoute(params.from, params.to);

//     const items = eligibleTemplates(route.international)
//         .map((template) => buildFlight(template, route, params, date))
//         .sort((a, b) => a.price - b.price);

//     // badges: cheapest = Best Deal, quickest non-stop = Fastest
//     if (items.length) {
//         items[0].badge = "Best Deal";
//         const quickest = items
//             .filter((flight) => flight.stops === 0 && flight !== items[0])
//             .sort((a, b) => a.durationMinutes - b.durationMinutes)[0];
//         if (quickest) quickest.badge = "Fastest";
//     }

//     return {
//         items,
//         meta: {
//             total: items.length,
//             international: route.international,
//             from: getAirport(params.from),
//             to: getAirport(params.to),
//             lowestPrice: items[0]?.price ?? null,
//         },
//     };
// }

// // Lowest fare for 5 days around the chosen date (shown in the date strip)
// export async function getFareCalendar(params, span = 5) {
//     const date = fromISODate(params.depart);
//     const today = startOfToday();
//     const route = getRoute(params.from, params.to);
//     const start = addDays(date, -2) < today ? today : addDays(date, -2);

//     return Array.from({ length: span }, (_, index) => {
//         const day = addDays(start, index);
//         return { iso: toISODate(day), price: lowestFare(route, day, params.cabin) };
//     });
// }

/*
  FLIGHT SERVICE  (dummy data today, API tomorrow)

  The pages only call the functions exported here. When your API is ready, replace the
  body of each function with a fetch() call and keep the returned shape the same:

    searchFlights(params)   -> { items: Flight[], meta }
    getFareCalendar(params) -> [{ iso, price }]

  params (already cleaned by parseFlightParams below):
    { trip, from, to, depart, return, legs, adults, children, infants, cabin }
*/

import data from "../data/flightResults.json";
import airports from "../constants/airports.json";
import { fromISODate, startOfToday, toISODate } from "../utils/dateHelpers";
import { toClock, toMinutes } from "../utils/timeUtils";
import { flightFare } from "../utils/fareCalc";
import {
    addDays,
    first,
    hashString,
    resolveISODate,
    toInt,
} from "../utils/searchHelpers";

const CABINS = ["Economy", "Premium Economy", "Business", "First Class"];
const CABIN_PRICE = { Economy: 1, "Premium Economy": 1.45, Business: 2.6, "First Class": 3.8 };
const CHECKIN_BAG = { "Premium Economy": "20 kg", Business: "30 kg", "First Class": "40 kg" };
const EXTRA_MINUTES_PER_STOP = 150;

const airportByCode = new Map(airports.map((airport) => [airport.code, airport]));
const airlineByCode = new Map(data.airlines.map((airline) => [airline.code, airline]));

export const getAirport = (code) => airportByCode.get(code) ?? null;

/* ---------- read + clean the URL ---------- */

const knownCode = (value, fallback) => {
    const code = String(first(value) ?? "").toUpperCase();
    return airportByCode.has(code) ? code : fallback;
};

export const parseFlightParams = (query = {}) => {
    const requested = first(query.trip);
    const trip = ["oneway", "roundtrip", "multicity"].includes(requested) ? requested : "oneway";

    // multicity: legs=DEL-BOM-2026-11-12,BOM-GOI-2026-11-14
    const legs =
        trip === "multicity"
            ? String(first(query.legs) ?? "")
                .split(",")
                .map((text) => text.split("-"))
                .filter((part) => part.length >= 5)
                .map(([from, to, ...date]) => ({
                    from: knownCode(from, "DEL"),
                    to: knownCode(to, "BOM"),
                    date: resolveISODate(date.join("-")),
                }))
            : [];

    const lead = legs[0];
    const from = lead ? lead.from : knownCode(query.from, "DEL");
    let to = lead ? lead.to : knownCode(query.to, "BOM");
    if (to === from) to = from === "BOM" ? "DEL" : "BOM";

    const depart = lead ? lead.date : resolveISODate(query.depart);
    const returnDate =
        trip === "roundtrip" && first(query.return) ? resolveISODate(query.return, depart) : null;

    const cabin = CABINS.includes(first(query.cabin)) ? first(query.cabin) : "Economy";
    const adults = toInt(query.adults, 1, 1, 9);

    return {
        trip,
        from,
        to,
        depart,
        return: returnDate && returnDate >= depart ? returnDate : null,
        legs,
        adults,
        children: toInt(query.children, 0, 0, 9),
        infants: toInt(query.infants, 0, 0, adults),
        cabin,
        airline: first(query.airline) ? String(first(query.airline)).toUpperCase() : null,
    };
};

/* ---------- dummy price / time logic ---------- */

const getRoute = (fromCode, toCode) => {
    const from = getAirport(fromCode);
    const to = getAirport(toCode);
    const international = from.country !== to.country;
    const key = [fromCode, toCode].sort().join("-");
    const known = data.routes[key];
    if (known) return { ...known, key, international };

    // not in the JSON: invent stable numbers from the route code
    const seed = hashString(key);
    return international
        ? { key, international, baseFare: 12000 + (seed % 27) * 1000, durationMinutes: 200 + (seed % 40) * 10 }
        : { key, international, baseFare: 2800 + (seed % 29) * 100, durationMinutes: 70 + (seed % 12) * 10 };
};

// Fares go up close to the travel date, on Fri/Sun, and vary a little day to day
const dateFactor = (date, routeKey) => {
    const days = Math.round((date - startOfToday()) / 86400000);
    let factor = 1;
    if (days < 3) factor += 0.22;
    else if (days < 7) factor += 0.1;
    else if (days > 45) factor -= 0.05;
    if (date.getDay() === 0 || date.getDay() === 5) factor += 0.08;
    factor += ((hashString(`${toISODate(date)}${routeKey}`) % 13) - 6) / 100;
    return factor;
};

const eligibleTemplates = (international) =>
    data.templates.filter((template) =>
        international
            ? template.scope === "international" || template.scope === "both"
            : template.scope === "domestic" || template.scope === "both"
    );

const priceFor = (template, route, date, cabin) =>
    Math.round((route.baseFare * template.priceFactor * dateFactor(date, route.key) * CABIN_PRICE[cabin]) / 10) * 10;

const buildFlight = (template, route, params, date) => {
    const durationMinutes =
        Math.round((route.durationMinutes * template.durationFactor + template.stops * EXTRA_MINUTES_PER_STOP) / 5) * 5;
    const departMinutes = toMinutes(template.departs);
    const arriveAbsolute = departMinutes + durationMinutes;
    const from = getAirport(params.from);
    const to = getAirport(params.to);
    const economy = params.cabin === "Economy";

    const amenities = [];
    const meal = economy ? template.meal : "Free Meal";
    if (meal) amenities.push({ id: "meal", label: meal });
    amenities.push({ id: "cabin", label: `${template.cabinBag} Cabin` });
    amenities.push({ id: "checkin", label: `${CHECKIN_BAG[params.cabin] ?? template.checkinBag} Check-in` });

    return {
        id: `${template.number.replace(/\s/g, "")}-${params.from}-${params.to}-${toISODate(date)}`,
        airline: airlineByCode.get(template.airline),
        flightNumber: template.number,
        from: { code: from.code, city: from.city, airport: from.name },
        to: { code: to.code, city: to.city, airport: to.name },
        date: toISODate(date),
        departs: template.departs,
        arrives: toClock(arriveAbsolute),
        arrivalDayOffset: Math.floor(arriveAbsolute / 1440),
        departMinutes,
        arriveMinutes: arriveAbsolute % 1440,
        durationMinutes,
        stops: template.stops,
        stopLabel: template.stops === 0 ? "Non-stop" : template.stops === 1 ? "1 Stop" : `${template.stops} Stops`,
        price: priceFor(template, route, date, params.cabin),
        currency: "INR",
        cabin: params.cabin,
        amenities,
        badge: null,
    };
};

const lowestFare = (route, date, cabin) =>
    Math.min(...eligibleTemplates(route.international).map((template) => priceFor(template, route, date, cabin)));

/* ---------- public API ---------- */

export async function searchFlights(params) {
    const date = fromISODate(params.depart);
    const route = getRoute(params.from, params.to);

    const items = eligibleTemplates(route.international)
        .map((template) => buildFlight(template, route, params, date))
        .sort((a, b) => a.price - b.price);

    // badges: cheapest = Best Deal, quickest non-stop = Fastest
    if (items.length) {
        items[0].badge = "Best Deal";
        const quickest = items
            .filter((flight) => flight.stops === 0 && flight !== items[0])
            .sort((a, b) => a.durationMinutes - b.durationMinutes)[0];
        if (quickest) quickest.badge = "Fastest";
    }

    return {
        items,
        meta: {
            total: items.length,
            international: route.international,
            from: getAirport(params.from),
            to: getAirport(params.to),
            lowestPrice: items[0]?.price ?? null,
        },
    };
}

// Lowest fare for 5 days around the chosen date (shown in the date strip)
export async function getFareCalendar(params, span = 5) {
    const date = fromISODate(params.depart);
    const today = startOfToday();
    const route = getRoute(params.from, params.to);
    const start = addDays(date, -2) < today ? today : addDays(date, -2);

    return Array.from({ length: span }, (_, index) => {
        const day = addDays(start, index);
        return { iso: toISODate(day), price: lowestFare(route, day, params.cabin) };
    });
}

/* ---------- details page ---------- */

const HUBS = ["BLR", "HYD", "AMD", "NAG", "IDR", "BHO", "LKO", "PNQ", "JAI"];

// Dummy segments for connecting flights: equal flying time, 1h+ layover at a hub
const buildSegments = (flight) => {
    if (flight.stops === 0) {
        return [{ from: flight.from, to: flight.to, departs: flight.departs, arrives: flight.arrives, durationMinutes: flight.durationMinutes, flightNumber: flight.flightNumber, layoverMinutes: 0 }];
    }

    const hubs = HUBS.filter((code) => code !== flight.from.code && code !== flight.to.code && getAirport(code));
    const layover = 60 + (hashString(flight.id) % 4) * 15;
    const flying = flight.durationMinutes - layover * flight.stops;
    const legMinutes = Math.round(flying / (flight.stops + 1) / 5) * 5;

    const stopsList = Array.from({ length: flight.stops }, (_, i) => {
        const hub = getAirport(hubs[(hashString(flight.id) + i) % hubs.length]);
        return { code: hub.code, city: hub.city, airport: hub.name };
    });
    const points = [flight.from, ...stopsList, flight.to];

    let clock = flight.departMinutes;
    return points.slice(0, -1).map((point, index) => {
        const departs = clock;
        const arrives = departs + (index === points.length - 2 ? flight.departMinutes + flight.durationMinutes - departs : legMinutes);
        clock = arrives + layover;
        return {
            from: point,
            to: points[index + 1],
            departs: toClock(departs),
            arrives: toClock(arrives),
            durationMinutes: arrives - departs,
            flightNumber: flight.flightNumber,
            layoverMinutes: index < points.length - 2 ? layover : 0,
        };
    });
};

const fareRules = (flight) => [
    { title: "Cancellation", text: `Cancel up to 4 hours before departure. Airline fee from Rs ${flight.cabin === "Economy" ? "3,000" : "4,500"} per passenger plus a Rs 300 service fee. The rest is refunded in 5-7 working days.` },
    { title: "Date change", text: "Free date change up to 24 hours before departure (fare difference applies). After that, an airline change fee applies." },
    { title: "Check-in", text: "Web check-in opens 48 hours before departure. Airport counters close 60 minutes before domestic and 75 minutes before international flights." },
    { title: "Documents", text: "Carry a valid government photo ID for domestic flights. International flights need a passport valid for 6 months and a visa where required." },
];

// The id already holds flight number, route and date, so the details can be rebuilt from the URL.
// API later: replace the body with fetch(`/api/flights/${id}`) and keep the returned shape.
export async function getFlightById(id, query = {}) {
    const [, from, to, ...dateParts] = String(id).split("-");
    const params = parseFlightParams({ ...query, trip: "oneway", from, to, depart: dateParts.join("-") });

    const { items } = await searchFlights(params);
    const flight = items.find((item) => item.id === id);
    if (!flight) return null;

    const travellers = { adults: params.adults, children: params.children, infants: params.infants };
    return {
        flight,
        params,
        segments: buildSegments(flight),
        baggage: {
            cabin: flight.amenities.find((a) => a.id === "cabin")?.label ?? "7 kg Cabin",
            checkin: flight.amenities.find((a) => a.id === "checkin")?.label ?? "15 kg Check-in",
            meal: flight.amenities.find((a) => a.id === "meal")?.label ?? "Paid Meal",
        },
        fareRules: fareRules(flight),
        fare: flightFare(flight.price, travellers),
        travellers,
    };
}



// Temporary function for Next.js static export
// export function getAllStaticFlightIds() {
//     const ids = new Set();

//     for (const [routeKey, route] of Object.entries(data.routes)) {
//         const [from, to] = routeKey.split("-");

//         for (const [source, destination] of [
//             [from, to],
//             [to, from],
//         ]) {
//             data.templates
//                 .filter(
//                     (template) =>
//                         route.distanceKm >= template.minKm &&
//                         route.distanceKm <= template.maxKm
//                 )
//                 .forEach((template) => {
//                     ids.add(`${template.id}-${source}-${destination}`);
//                 });
//         }
//     }

//     return [...ids].map((id) => ({ id }));
// }