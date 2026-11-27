import { fromISODate, startOfToday, toISODate } from "./dateHelpers";

/* ---------- reading ?query params (Next 16: searchParams is a Promise, await it first) ---------- */

export const first = (value) => (Array.isArray(value) ? value[0] : value);

export const toInt = (value, fallback, min = 0, max = 99) => {
    const number = parseInt(first(value), 10);
    if (Number.isNaN(number)) return fallback;
    return Math.min(Math.max(number, min), max);
};

const ISO = /^\d{4}-\d{2}-\d{2}$/;

// Valid, not-in-the-past ISO date, otherwise the fallback (default: today)
export const resolveISODate = (value, fallback) => {
    const today = startOfToday();
    const text = first(value);
    if (typeof text === "string" && ISO.test(text)) {
        const date = fromISODate(text);
        if (!Number.isNaN(date.getTime())) return toISODate(date < today ? today : date);
    }
    return fallback ?? toISODate(today);
};

export const addDays = (date, days) => {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
};

export const daysBetween = (from, to) => Math.round((to - from) / 86400000);

/* ---------- display ---------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// "Tue, 12 Nov"
export const formatShortDay = (date) =>
    `${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;

// "Tue, 12 Nov 2026"
export const formatLongDay = (date) => `${formatShortDay(date)} ${date.getFullYear()}`;

/* ---------- deterministic dummy variation ---------- */

export const hashString = (text) => {
    let hash = 5381;
    for (let i = 0; i < text.length; i += 1) {
        hash = ((hash << 5) + hash + text.charCodeAt(i)) >>> 0;
    }
    return hash;
};

// Same seed always gives the same number between min and max (inclusive)
export const seeded = (seed, min, max) => min + (hashString(String(seed)) % (max - min + 1));

/* ---------- building URLs ---------- */

// Flight search URL query, with optional overrides (e.g. a new depart date)
export const flightQueryString = (params, overrides = {}) => {
    const next = { ...params, ...overrides };
    const query = new URLSearchParams({ trip: next.trip });

    if (next.trip === "multicity" && next.legs?.length) {
        query.set("legs", next.legs.map((leg) => `${leg.from}-${leg.to}-${leg.date}`).join(","));
    } else {
        query.set("from", next.from);
        query.set("to", next.to);
        query.set("depart", next.depart);
        if (next.trip === "roundtrip" && next.return) {
            query.set("return", next.return < next.depart ? next.depart : next.return);
        }
    }

    query.set("adults", String(next.adults));
    query.set("children", String(next.children));
    query.set("infants", String(next.infants));
    query.set("cabin", next.cabin);
    return query.toString();
};
