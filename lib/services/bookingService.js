/*
  BOOKING SERVICE (dummy data today, API tomorrow)
    getMyBookings(userId?) -> Booking[]
    Booking = { id, type: "flight"|"hotel"|"train", status: "confirmed"|"upcoming"|"completed"|"cancelled",
                title, date (ISO), endDate? (ISO, hotels), travellers, detail, amount, image? }
*/
import data from "../data/bookings.json";

export async function getMyBookings() {
    return data.bookings;
}