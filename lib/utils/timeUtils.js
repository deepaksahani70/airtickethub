// "06:20" -> 380
export const toMinutes = (clock) => {
    const [hours, minutes] = clock.split(":").map(Number);
    return hours * 60 + minutes;
};

// 380 -> "06:20" (wraps past midnight)
export const toClock = (minutes) => {
    const total = ((minutes % 1440) + 1440) % 1440;
    const hh = String(Math.floor(total / 60)).padStart(2, "0");
    const mm = String(total % 60).padStart(2, "0");
    return `${hh}:${mm}`;
};

// 135 -> "2h 15m"
export const formatDuration = (minutes) =>
    `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;

// 12400 -> "12.4k"
export const formatCompact = (count) =>
    count >= 1000 ? `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(count);

// Time-of-day slots used by the departure / arrival filters
export const TIME_SLOTS = [
    { value: "early", label: "Before 6 AM", from: 0, to: 360 },
    { value: "morning", label: "6 AM - 12 PM", from: 360, to: 720 },
    { value: "afternoon", label: "12 PM - 6 PM", from: 720, to: 1080 },
    { value: "evening", label: "After 6 PM", from: 1080, to: 1440 },
];

export const inSlot = (minutes, slot) => {
    const clock = ((minutes % 1440) + 1440) % 1440;
    return clock >= slot.from && clock < slot.to;
};
