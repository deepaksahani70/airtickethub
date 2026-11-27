/*
  Filter + sort config for /flights/search  (used by FlightResults.jsx)
  Same shape as trainFilters.js / hotelFilters.js, so the generic filterEngine runs all three.
*/

import { TIME_SLOTS, inSlot } from "../utils/timeUtils";

const slotOptions = (pick) =>
    TIME_SLOTS.map((slot) => ({
        value: slot.value,
        label: slot.label,
        test: (flight) => inSlot(pick(flight), slot),
    }));

export const flightFilterGroups = [
    {
        id: "stops",
        title: "Stops",
        type: "checkbox",
        meta: "minPrice",
        options: [
            { value: "0", label: "Non Stop", test: (flight) => flight.stops === 0 },
            { value: "1", label: "1 Stop", test: (flight) => flight.stops === 1 },
            { value: "2", label: "2+ Stops", test: (flight) => flight.stops >= 2 },
        ],
    },
    {
        id: "airlines",
        title: "Airlines",
        type: "checkbox",
        meta: "minPrice",
        // only the airlines that actually fly this route
        options: (flights) => {
            const seen = new Map();
            flights.forEach((flight) => seen.set(flight.airline.code, flight.airline.name));
            return [...seen.entries()]
                .sort((a, b) => a[1].localeCompare(b[1]))
                .map(([code, name]) => ({ value: code, label: name, test: (flight) => flight.airline.code === code }));
        },
    },
    {
        id: "departure",
        title: "Departure Time",
        type: "checkbox",
        meta: "count",
        options: slotOptions((flight) => flight.departMinutes),
    },
    {
        id: "arrival",
        title: "Arrival Time",
        type: "checkbox",
        meta: "count",
        options: slotOptions((flight) => flight.arriveMinutes),
    },
    {
        id: "price",
        title: "Price Range",
        type: "range",
        step: 500,
        get: (flight) => flight.price,
    },
];

export const flightSorts = [
    { value: "price", label: "Lowest Price", compare: (a, b) => a.price - b.price },
    { value: "fastest", label: "Fastest", compare: (a, b) => a.durationMinutes - b.durationMinutes || a.price - b.price },
    { value: "depart-early", label: "Earliest Departure", compare: (a, b) => a.departMinutes - b.departMinutes },
    { value: "depart-late", label: "Latest Departure", compare: (a, b) => b.departMinutes - a.departMinutes },
];

export const flightPriceOf = (flight) => flight.price;
