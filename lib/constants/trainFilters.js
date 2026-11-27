/*
  Filter + sort config for /trains/search  (used by TrainResults.jsx)
  The "Class" filter also decides which fare the card shows (see getShownFare below).
*/

import { TIME_SLOTS, inSlot } from "../utils/timeUtils";
import { trainClasses } from "./trainClasses";

const hasClass = (train, id) => train.classes.some((item) => item.id === id);

export const trainFilterGroups = [
    {
        id: "classes",
        title: "Class",
        type: "checkbox",
        meta: "minPrice",
        options: trainClasses
            .filter((item) => item.id !== "ALL")
            .map((item) => ({
                value: item.id,
                label: `${item.name} (${item.id})`,
                test: (train) => hasClass(train, item.id),
            })),
    },
    {
        id: "quota",
        title: "Quota",
        type: "checkbox",
        meta: "count",
        options: ["General", "Tatkal", "Premium Tatkal"].map((name) => ({
            value: name,
            label: name,
            test: (train) => train.quotas.includes(name),
        })),
    },
    {
        id: "type",
        title: "Train Type",
        type: "checkbox",
        meta: "count",
        // only the types that run on this route
        options: (trains) =>
            [...new Set(trains.map((train) => train.type))].sort().map((type) => ({
                value: type,
                label: type,
                test: (train) => train.type === type,
            })),
    },
    {
        id: "departure",
        title: "Departure Time",
        type: "checkbox",
        meta: "count",
        options: TIME_SLOTS.map((slot) => ({
            value: slot.value,
            label: slot.label,
            test: (train) => inSlot(train.departMinutes, slot),
        })),
    },
];

// Fare to show on the card: the cheapest of the selected classes, else the cheapest overall
export const getShownFare = (train, values) => {
    const selected = values?.classes ?? [];
    const pool = selected.length ? train.classes.filter((item) => selected.includes(item.id)) : train.classes;
    const list = pool.length ? pool : train.classes;
    return list.reduce((best, item) => (item.fare < best.fare ? item : best), list[0]);
};

export const trainSorts = [
    { value: "departure", label: "Departure Time", compare: (a, b) => a.departMinutes - b.departMinutes },
    { value: "fastest", label: "Fastest", compare: (a, b) => a.durationMinutes - b.durationMinutes },
    { value: "price", label: "Lowest Price", compare: (a, b, values) => getShownFare(a, values).fare - getShownFare(b, values).fare },
    { value: "rating", label: "Top Rated", compare: (a, b) => b.rating - a.rating },
];

export const trainPriceOf = (train) => train.minFare;
