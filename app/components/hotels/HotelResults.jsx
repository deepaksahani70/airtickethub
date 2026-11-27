"use client";
import SearchResults from "../search/SearchResults/SearchResults";
import HotelResultCard from "./HotelResultCard/HotelResultCard";
import { hotelFilterGroups, hotelPriceOf, hotelSorts, initialHotelFilters } from "../../../lib/constants/hotelFilters";
// import { hotelAside } from "../../../lib/constants/resultsAside";

// type = ?type=luxury | budget | homestay ... (from the category cards on /hotels)
const HotelResults = ({ hotels, query, type, amenityLabels, notice }) => {
    const initial = initialHotelFilters(type);
    if (type === "budget") initial.price = [0, 3000]; // clamped to the real price bounds by the engine

    return (
        <SearchResults
            items={hotels}
            groups={hotelFilterGroups}
            sorts={hotelSorts}
            defaultSort="recommended"
            initialValues={initial}
            priceOf={hotelPriceOf}
            noun="hotels"
            // aside={hotelAside}
            notice={notice}
            renderItem={(hotel) => <HotelResultCard key={hotel.id} hotel={hotel} query={query} amenityLabels={amenityLabels} />}
        />
    );
};

export default HotelResults;
