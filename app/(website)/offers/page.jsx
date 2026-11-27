import OffersList from "@/app/components/offers/OffersList";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import { getOffers } from "../../../lib/services/offerService";

export const metadata = {
    title: "Offers & Deals - Flights, Hotels, Trains | AirTicketHub",
    description: "Latest coupon codes and discounts on flights, hotels and train bookings.",
};

const OffersPage = async () => {
    const offers = await getOffers(); // API later: only offerService changes

    return (
        <>
            <ResultsBanner title="Offers & Deals" meta={["Coupon codes and discounts on flights, hotels and trains"]} overlap={0} />
            <OffersList offers={offers} />
        </>
    );
};

export default OffersPage;
