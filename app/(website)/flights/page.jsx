
import { RiFlightTakeoffLine } from "react-icons/ri";
import { flightRouteLinks } from "../../../lib/constants/flightData";
import Hero from "@/app/components/home/Hero/Hero";
import RouteLinkGrid from "@/app/components/common/RouteLinkGrid/RouteLinkGrid";
import PopularFlightRoutes from "@/app/components/flights/PopularFlightRoutes/PopularFlightRoutes";
import FlightOffers from "../../components/flights/FlightOffers/FlightOffers";
import TopAirlines from "@/app/components/flights/TopAirlines/TopAirlines";
import FlightContent from "@/app/components/flights/FlightContent/FlightContent";

export const metadata = {
    title: "Book Flight Tickets Online | AirTicketHub",
    description:
        "Search and book domestic and international flights at the best fares on AirTicketHub. Compare airlines, check dates and book in a few steps.",
};

const Flights = () => {
    return (
        <>
            <Hero
                eyebrow="Fly Anywhere"
                lineOne="Book Flights at the Best Fares"
                lineTwo="Domestic &"
                accent="International"
                points={["Best fares", "Top airlines", "Easy cancellation"]}
                activeTab="flights"
            />
            <PopularFlightRoutes />
            <FlightOffers />
            <TopAirlines />
            <RouteLinkGrid
                title="Cheap Flights on Popular Routes"
                subtitle="Jump straight to the routes people book most"
                routes={flightRouteLinks}
                icon={<RiFlightTakeoffLine aria-hidden="true" />}
                cta="Search Flights"
            />
            <FlightContent />
        </>
    );
};

export default Flights;
