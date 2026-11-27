/*
  OFFERS SERVICE (dummy data today, API tomorrow)
    getOffers() -> Offer[]   { id, category: "flights"|"hotels"|"trains", code, title, description, badge, condition, validTill }
*/
import data from "../data/offers.json";

export async function getOffers() {
    return data.offers;
}
