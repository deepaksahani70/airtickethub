
import Hero from "@/app/components/home/Hero/Hero";
import TrainSearchForm from "@/app/components/search/TrainSearchForm/TrainSearchForm";
import Offers from "@/app/components/common/Offers/Offers";
import { trainOffer } from "../../../lib/constants/offerData";
import Categories from "@/app/components/common/Categories/Categories";
import { hotelCategories } from "../../../lib/constants/categories";

import PopularTrainRoutes from "@/app/components/trains/PopularTrainRoutes/PopularTrainRoutes";
import RouteLinks from "@/app/components/trains/RouteLinks/RouteLinks";
import TrainContent from "@/app/components/trains/TrainContent/TrainContent";

export const metadata = {
    title: "Book Train Tickets Online | AirTicketHub",
    description:
        "Search trains between major stations, compare classes and book your train tickets online on AirTicketHub.",
};

const TrainsPage = () => {
    return (
        <>
            <Hero
                image="/images/trains/train-banner.webp"
                eyebrow="Travel by Rail"
                lineOne="Book Train Tickets Online"
                lineTwo="Comfortable Journeys,"
                accent="Made Easy"
                points={["All major routes", "Easy booking", "Secure payments"]}
                activeTab="trains"
            >
                <TrainSearchForm />
            </Hero>
            <Categories categories={hotelCategories} />
            <PopularTrainRoutes />
            <RouteLinks />
            <Offers data={trainOffer} />
            <TrainContent />
        </>

    );
};

export default TrainsPage;

