/*
  Filter + sort config for /hotels/search  (used by HotelResults.jsx)
*/

export const hotelFilterGroups = [
    {
        id: "price",
        title: "Price Range (per night)",
        type: "range",
        step: 500,
        get: (hotel) => hotel.pricePerNight,
    },
    {
        id: "stars",
        title: "Star Rating",
        type: "checkbox",
        meta: "count",
        options: [5, 4, 3, 2, 1].map((stars) => ({
            value: String(stars),
            label: `${stars} Star${stars > 1 ? "s" : ""}`,
            test: (hotel) => hotel.stars === stars,
        })),
    },
    {
        id: "propertyType",
        title: "Property Type",
        type: "checkbox",
        meta: "count",
        options: [
            { value: "hotel", label: "Hotel" },
            { value: "resort", label: "Resort" },
            { value: "apartment", label: "Apartment" },
            { value: "homestay", label: "Homestay" },
            { value: "guesthouse", label: "Guest House" },
        ].map((item) => ({ ...item, test: (hotel) => hotel.propertyType === item.value })),
    },
    {
        id: "amenities",
        title: "Amenities",
        type: "checkbox",
        meta: "count",
        // ticked options are OR-ed like every other group
        options: [
            { value: "wifi", label: "Free WiFi" },
            { value: "pool", label: "Swimming Pool" },
            { value: "parking", label: "Free Parking" },
            { value: "breakfast", label: "Breakfast Included" },
            { value: "spa", label: "Spa" },
            { value: "gym", label: "Gym" },
        ].map((item) => ({ ...item, test: (hotel) => hotel.amenities.includes(item.value) })),
    },
];

export const hotelSorts = [
    { value: "recommended", label: "Recommended", compare: () => 0 },
    { value: "price-low", label: "Price: Low to High", compare: (a, b) => a.pricePerNight - b.pricePerNight },
    { value: "price-high", label: "Price: High to Low", compare: (a, b) => b.pricePerNight - a.pricePerNight },
    { value: "rating", label: "Guest Rating", compare: (a, b) => b.rating - a.rating || b.reviews - a.reviews },
    { value: "stars", label: "Star Rating", compare: (a, b) => b.stars - a.stars || b.rating - a.rating },
];

export const hotelPriceOf = (hotel) => hotel.pricePerNight;

/*
  ?type=... from the hotel category cards -> starting filters
    luxury -> 5 star, budget -> price up to Rs 3000 (set in HotelResults, needs bounds),
    homestay / resort / apartment / guesthouse -> property type
*/
export const initialHotelFilters = (type) => {
    if (type === "luxury") return { stars: ["5"] };
    if (["homestay", "resort", "apartment", "guesthouse"].includes(type)) return { propertyType: [type] };
    return {};
};
