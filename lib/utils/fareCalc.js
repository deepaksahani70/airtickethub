/*
  Pure price maths for the details pages (no data, safe to import in client components).
  Dummy rules - replace with the numbers your API / pricing engine sends.
  Every function returns { rows: [{ label, value, note? }], total }.
*/

const round = (value) => Math.round(value);

/* ---------- flights ---------- */

// price = fare per adult (incl. everything) from the search result
export const flightFare = (price, { adults = 1, children = 0, infants = 0 } = {}) => {
    const baseShare = 0.76; // rest is taxes & fees
    const perAdult = price;
    const infantFare = 1500;

    const base = round(perAdult * baseShare * (adults + children));
    const taxes = round(perAdult * (1 - baseShare) * (adults + children));
    const infantTotal = infants * infantFare;

    const rows = [
        { label: `Base fare (${adults} adult${adults > 1 ? "s" : ""}${children ? `, ${children} child` : ""})`, value: base },
        { label: "Taxes & fees", value: taxes },
    ];
    if (infants) rows.push({ label: `Infant${infants > 1 ? "s" : ""} (${infants})`, value: infantTotal });
    rows.push({ label: "Convenience fee", value: 0, note: "Free" });

    return { rows, total: base + taxes + infantTotal };
};

/* ---------- trains ---------- */

const TATKAL = { General: 0, Tatkal: 0.3, "Premium Tatkal": 0.5 };
const RESERVATION_FEE = { SL: 20, "3A": 40, "2A": 50, "1A": 60, CC: 40, "2S": 15, "3E": 40 };

export const trainFare = (fare, classId, quota, passengers = 1) => {
    const base = fare * passengers;
    const tatkal = round(base * (TATKAL[quota] ?? 0));
    const reservation = (RESERVATION_FEE[classId] ?? 40) * passengers;
    const gst = ["SL", "2S"].includes(classId) ? 0 : round((base + reservation) * 0.05);
    const convenience = 20 * passengers;

    const rows = [{ label: `Base fare x ${passengers}`, value: base }];
    if (tatkal) rows.push({ label: `${quota} charge`, value: tatkal });
    rows.push({ label: "Reservation fee", value: reservation });
    if (gst) rows.push({ label: "GST (5%)", value: gst });
    rows.push({ label: "Convenience fee", value: convenience });

    return { rows, total: base + tatkal + reservation + gst + convenience };
};

/* ---------- hotels ---------- */

// roomPrice = price per night for ONE room of the chosen type
export const hotelPrice = ({ roomPrice, nights, rooms, originalPrice = null }) => {
    const stay = roomPrice * nights * rooms;
    const taxRate = roomPrice >= 7500 ? 0.18 : roomPrice >= 1000 ? 0.12 : 0;
    const taxes = round(stay * taxRate);
    const saved = originalPrice && originalPrice > roomPrice ? (originalPrice - roomPrice) * nights * rooms : 0;

    const rows = [{ label: `${rooms} room x ${nights} night${nights > 1 ? "s" : ""}`, value: stay }];
    rows.push({ label: `Taxes & fees (${Math.round(taxRate * 100)}%)`, value: taxes });
    if (saved) rows.push({ label: "You save", value: -saved, note: "Already included", tone: "save" });

    return { rows: rows.filter((row) => row.tone !== "save"), saved, total: stay + taxes };
};
