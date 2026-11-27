
import Hero from "../components/home/Hero/Hero";
import ServiceCards from "../components/home/ServiceCards/ServiceCards";
import WhyChooseUs from "../components/home/WhyChooseUs/WhyChooseUs";
import PopularDestinations from "../components/home/PopularDestinations/PopularDestinations";
import OfferBanners from "../components/home/OfferBanners/OfferBanners";
import Accordion from "../components/common/Accordion/Accordion";
import { trainOffer } from "../../lib/constants/offerData";
import Offers from "../components/common/Offers/Offers";
import FlightOffers from "../components/flights/FlightOffers/FlightOffers";
import FaqSection from "../components/common/FaqSection/FaqSection";
export const metadata = {
  title: "AirTicketHub - Book Flights, Hotels & Trains",
  description:
    "Book flights, hotels and trains in one place. Best prices, easy booking and trusted by millions.",
};

const HomePage = () => {
  return (
    <>
      <Hero />
      <ServiceCards />
      <WhyChooseUs />
      <PopularDestinations />
      <OfferBanners />
      <FlightOffers />
      <Offers data={trainOffer} />
      <FaqSection />
    </>
  );
};

export default HomePage;