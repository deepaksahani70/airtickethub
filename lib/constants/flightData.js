// DUMMY DATA for the /flights page - replace with API data later.
// import { dummyImage } from "../utils/dummyImage";

const searchHref = (from, to) =>
    `/flights/search?trip=oneway&from=${from}&to=${to}&adults=1&children=0&infants=0&cabin=Economy`;

const route = (id, from, to, fromCode, toCode, duration, price) => ({
    id,
    from,
    to,
    fromCode,
    toCode,
    duration,
    price,
    image: null,
    href: searchHref(fromCode, toCode),
});

export const domesticRoutes = [
    route("del-bom", "Delhi", "Mumbai", "DEL", "BOM", "2h 15m", 3899),
    route("bom-blr", "Mumbai", "Bengaluru", "BOM", "BLR", "1h 50m", 3299),
    route("del-goi", "Delhi", "Goa", "DEL", "GOI", "2h 40m", 4599),
    route("del-blr", "Delhi", "Bengaluru", "DEL", "BLR", "2h 45m", 4199),
    route("ccu-del", "Kolkata", "Delhi", "CCU", "DEL", "2h 20m", 3999),
    route("maa-hyd", "Chennai", "Hyderabad", "MAA", "HYD", "1h 15m", 2799),
    route("bom-goi", "Mumbai", "Goa", "BOM", "GOI", "1h 10m", 2999),
    route("del-jai", "Delhi", "Jaipur", "DEL", "JAI", "1h 00m", 2599),
];

export const internationalRoutes = [
    route("del-dxb", "Delhi", "Dubai", "DEL", "DXB", "3h 40m", 14999),
    route("bom-sin", "Mumbai", "Singapore", "BOM", "SIN", "5h 30m", 18999),
    route("del-bkk", "Delhi", "Bangkok", "DEL", "BKK", "4h 00m", 12999),
    route("del-lhr", "Delhi", "London", "DEL", "LHR", "9h 10m", 38999),
    route("bom-dxb", "Mumbai", "Dubai", "BOM", "DXB", "3h 15m", 13999),
    route("del-dps", "Delhi", "Bali", "DEL", "DPS", "7h 30m", 24999),
    route("maa-sin", "Chennai", "Singapore", "MAA", "SIN", "4h 20m", 16999),
    route("blr-dxb", "Bengaluru", "Dubai", "BLR", "DXB", "4h 00m", 15999),
];

export const offers = [
    {
        id: "domestic",
        tone: "blue",
        code: "FLYNOW",
        title: "Flat 10% off on domestic flights",
        text: "Save up to ₹1,000 on your first booking.",
        terms: "Sample offer",
    },
    {
        id: "intl",
        tone: "orange",
        code: "GLOBE15",
        title: "Up to ₹3,000 off on international flights",
        text: "Valid on select routes and airlines.",
        terms: "Sample offer",
    },
    {
        id: "upi",
        tone: "green",
        code: "UPISAVE",
        title: "Extra savings when you pay by UPI",
        text: "Get an instant discount on flight bookings.",
        terms: "Sample offer",
    },
    {
        id: "weekend",
        tone: "purple",
        code: "WEEKEND",
        title: "Weekend getaway fares",
        text: "Special fares on Friday and Sunday flights.",
        terms: "Sample offer",
    },
];

export const airlines = [
    { id: "6E", name: "IndiGo", type: "Domestic & International", tone: "blue" },
    { id: "AI", name: "Air India", type: "Domestic & International", tone: "red" },
    { id: "IX", name: "Air India Express", type: "Domestic & International", tone: "orange" },
    { id: "QP", name: "Akasa Air", type: "Domestic", tone: "orange" },
    { id: "SG", name: "SpiceJet", type: "Domestic & International", tone: "red" },
    { id: "EK", name: "Emirates", type: "International", tone: "red" },
    { id: "QR", name: "Qatar Airways", type: "International", tone: "purple" },
    { id: "SQ", name: "Singapore Airlines", type: "International", tone: "blue" },
].map((airline) => ({ ...airline, href: `/flights/search?airline=${airline.id}` }));

export const flightRouteLinks = [
    ["Delhi", "Mumbai", "DEL", "BOM"],
    ["Mumbai", "Delhi", "BOM", "DEL"],
    ["Delhi", "Bengaluru", "DEL", "BLR"],
    ["Bengaluru", "Delhi", "BLR", "DEL"],
    ["Mumbai", "Bengaluru", "BOM", "BLR"],
    ["Delhi", "Kolkata", "DEL", "CCU"],
    ["Delhi", "Goa", "DEL", "GOI"],
    ["Chennai", "Delhi", "MAA", "DEL"],
    ["Hyderabad", "Mumbai", "HYD", "BOM"],
    ["Mumbai", "Dubai", "BOM", "DXB"],
    ["Delhi", "Dubai", "DEL", "DXB"],
    ["Delhi", "London", "DEL", "LHR"],
].map(([from, to, fromCode, toCode]) => ({
    id: `${fromCode}-${toCode}`,
    from,
    to,
    fromCode,
    toCode,
    href: searchHref(fromCode, toCode),
}));