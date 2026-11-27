

/*
  TRAIN SERVICE  (dummy data today, API tomorrow)

    searchTrains(params) -> { items: Train[], meta }

  params (cleaned by parseTrainParams): { from, to, date, classId }
  Replace the body with a fetch() call later and keep the returned shape.
*/

import data from "../data/trainResults.json";
import stations from "../constants/trainStations.json";
import { trainClasses } from "../constants/trainClasses";
import { toClock, toMinutes, formatCompact } from "../utils/timeUtils";
import { first, hashString, resolveISODate, seeded } from "../utils/searchHelpers";

const stationByCode = new Map(stations.map((station) => [station.code, station]));
const classById = new Map(trainClasses.map((item) => [item.id, item]));

// fare per km by class and a price factor by train type
const RATE = { SL: 0.38, "3A": 1.0, "2A": 1.45, "1A": 2.4, CC: 1.2, "2S": 0.22, "3E": 0.8 };
const TYPE_FACTOR = { Rajdhani: 1.25, Duronto: 1.15, Shatabdi: 1.1, "Vande Bharat": 1.25, Superfast: 1.0, Express: 0.95, Mail: 0.9 };
const MIN_FARE = { SL: 165, "3A": 440, "2A": 620, "1A": 1100, CC: 330, "2S": 90, "3E": 380 };

// Station not in our list (e.g. a code typed in the URL): still show something sensible
export const getStation = (code) =>
    stationByCode.get(code) ?? { code, name: code, city: code, state: "" };

export const parseTrainParams = (query = {}) => {
    const code = (value, fallback) => {
        const text = String(first(value) ?? "").toUpperCase();
        return text || fallback;
    };
    const from = code(query.from, "NDLS");
    let to = code(query.to, "BCT");
    if (to === from) to = from === "BCT" ? "NDLS" : "BCT";

    const requested = first(query.class);
    return {
        from,
        to,
        date: resolveISODate(query.date),
        classId: classById.has(requested) ? requested : "ALL",
    };
};

const getDistance = (fromCode, toCode) => {
    const key = [fromCode, toCode].sort().join("-");
    return data.routes[key]?.distanceKm ?? 300 + (hashString(key) % 1900);
};

const roundTo = (value, step) => Math.round(value / step) * step;

const availability = (seed) => {
    const roll = seeded(`${seed}-roll`, 0, 99);
    if (roll < 55) return `AVL ${seeded(`${seed}-a`, 12, 180)}`;
    if (roll < 80) return `RAC ${seeded(`${seed}-r`, 1, 30)}`;
    return `WL ${seeded(`${seed}-w`, 1, 60)}`;
};

const buildTrain = (template, params, distanceKm) => {
    const from = getStation(params.from);
    const to = getStation(params.to);

    const durationMinutes = roundTo((distanceKm / template.speed) * 60, 5);
    const departMinutes = toMinutes(template.departs);
    const arriveAbsolute = departMinutes + durationMinutes;
    const halts = template.haltEveryKm ? Math.max(1, Math.round(distanceKm / template.haltEveryKm)) : 0;

    const classes = template.classes.map((id) => {
        const fare = Math.max(MIN_FARE[id], roundTo(distanceKm * RATE[id] * TYPE_FACTOR[template.type], 5));
        return {
            id,
            name: classById.get(id)?.name ?? id,
            fare,
            availability: availability(`${template.id}${id}${params.from}${params.to}${params.date}`),
        };
    });

    return {
        id: `${template.number}-${params.from}-${params.to}`,
        number: template.number,
        name: template.name,
        type: template.type,
        from: { code: from.code, name: from.name },
        to: { code: to.code, name: to.name },
        date: params.date,
        departs: template.departs,
        arrives: toClock(arriveAbsolute),
        arrivalDayOffset: Math.floor(arriveAbsolute / 1440),
        departMinutes,
        arriveMinutes: arriveAbsolute % 1440,
        durationMinutes,
        distanceKm,
        haltsLabel: halts === 0 ? "Non-Stop" : `${halts} halts`,
        classes,
        minFare: Math.min(...classes.map((item) => item.fare)),
        quotas: template.quotas,
        rating: template.rating,
        reviews: template.reviews,
        reviewsLabel: formatCompact(template.reviews),
        image: null, // card photo URL - set from your API / own images
    };
};

export async function searchTrains(params) {
    const distanceKm = getDistance(params.from, params.to);

    const items = data.templates
        .filter((template) => distanceKm >= template.minKm && distanceKm <= template.maxKm)
        .map((template) => buildTrain(template, params, distanceKm))
        .sort((a, b) => a.departMinutes - b.departMinutes);

    return {
        items,
        meta: {
            total: items.length,
            from: getStation(params.from),
            to: getStation(params.to),
            distanceKm,
        },
    };
}

/* ---------- details page ---------- */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Dummy stop list: stations (from our station list) spread along the journey
const buildSchedule = (train) => {
    const pool = stations.filter((station) => station.code !== train.from.code && station.code !== train.to.code);
    const halts = train.haltsLabel === "Non-Stop" ? 0 : Math.min(6, parseInt(train.haltsLabel, 10) || 0);

    const picked = [];
    for (let i = 0; i < halts; i += 1) {
        const station = pool[(hashString(`${train.id}${i}`) + i * 7) % pool.length];
        if (!picked.some((item) => item.code === station.code)) picked.push(station);
    }

    const total = train.durationMinutes;
    const stops = picked.map((station, index) => {
        const arrive = train.departMinutes + Math.round((total * (index + 1)) / (picked.length + 1) / 5) * 5;
        const wait = 2 + (hashString(`${station.code}${train.id}`) % 8);
        return {
            code: station.code,
            name: station.name,
            arrives: toClock(arrive),
            departs: toClock(arrive + wait),
            haltMinutes: wait,
            day: Math.floor(arrive / 1440) + 1,
            distanceKm: Math.round((train.distanceKm * (index + 1)) / (picked.length + 1)),
        };
    });

    return [
        { code: train.from.code, name: train.from.name, arrives: null, departs: train.departs, day: 1, distanceKm: 0 },
        ...stops,
        { code: train.to.code, name: train.to.name, arrives: train.arrives, departs: null, day: train.arrivalDayOffset + 1, distanceKm: train.distanceKm },
    ];
};

// id = "<number>-<FROM>-<TO>", the travel date comes from ?date=
// API later: replace the body with fetch(`/api/trains/${id}?date=...`) and keep the returned shape.
export async function getTrainById(id, query = {}) {
    const [number, from, to] = String(id).split("-");
    const params = parseTrainParams({ ...query, from, to });

    const { items } = await searchTrains(params);
    const train = items.find((item) => item.id === id);
    if (!train) return null;

    const runs = hashString(train.number) % 3 === 0 ? [0, 2, 4] : hashString(train.number) % 3 === 1 ? [0, 1, 2, 3, 4, 5, 6] : [1, 3, 5, 6];
    return {
        train,
        params,
        schedule: buildSchedule(train),
        runsOn: runs.length === 7 ? "Daily" : runs.map((day) => DAYS[day]).join(", "),
        pantry: ["Rajdhani", "Duronto", "Shatabdi", "Vande Bharat"].includes(train.type),
        averageSpeed: Math.round(train.distanceKm / (train.durationMinutes / 60)),
        selectedClass: params.classId,
    };
}



// this is for statis OUT it's temporori

// export function getAllStaticTrainIds() {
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
//                     ids.add(`${template.number}-${source}-${destination}`);
//                 });
//         }
//     }

//     return [...ids].map((id) => ({ id }));
// }