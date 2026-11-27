// Date helpers used by the flight search form and calendar.

export const startOfToday = () => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
};

// "2026-10-07" (local date, not UTC)
export const toISODate = (date) => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

export const fromISODate = (value) => {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
};

// "7 Oct 2026"
export const formatDay = (date) =>
    date
        ? date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
        })
        : "";

// "Wednesday"
export const formatWeekday = (date) =>
    date ? date.toLocaleDateString("en-IN", { weekday: "long" }) : "";

// Dummy fare shown under each calendar date (replace with API data later).
export const getDummyFare = (date) => {
    const seed =
        date.getDate() * 31 + (date.getMonth() + 1) * 17 + date.getDay() * 13;
    return 3200 + (seed % 23) * 210;
};

export const LOW_FARE_LIMIT = 4500;