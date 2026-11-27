import Hero from "@/app/components/home/Hero/Hero";
import HotelSearchForm from "@/app/components/search/Hotels/HotelSearchForm";
import DestinationsCard from "@/app/components/common/DestinationsCard/DestinationsCard";
import RecommendedHotels from "@/app/components/hotels/Recommendedhotels/Recommendedhotels";
import Offers from "@/app/components/common/Offers/Offers";
import { hotelOffer } from "../../../lib/constants/offerData";
import { hotelDestinations } from "../../../lib/constants/destinations";
import Categories from "@/app/components/common/Categories/Categories";
import { hotelCategories } from "../../../lib/constants/categories";

export const metadata = {
    title: "Book Hotels Online at the Best Prices | AirTicketHub",
    description:
        "Search and book hotels from budget stays to luxury resorts. Compare prices, check amenities and book your stay on AirTicketHub.",
};

const Hotels = () => {
    return (
        <>
            <Hero
                image="/images/hotels/hotel-banner.webp"
                eyebrow="Stay Anywhere"
                lineOne="Book Hotels at the Best Prices"
                lineTwo="From Budget to Luxury,"
                accent="Stay Your Way"
                points={["Best prices", "Free cancellation options", "Verified stays"]}
                activeTab="hotels"
            >
                <HotelSearchForm />
            </Hero>
            <Categories categories={hotelCategories} />
            <DestinationsCard
                title="Popular Destinations"
                destinations={hotelDestinations}
                viewAllHref=""
                itemLabel="Hotels"
            />
            <RecommendedHotels />
            <Offers data={hotelOffer} />
        </>
    )
}
export default Hotels;
