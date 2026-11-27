"use client";

import SearchResults from "../search/SearchResults/SearchResults";
import FlightResultCard from "./FlightResultCard/FlightResultCard";
import { flightFilterGroups, flightPriceOf, flightSorts } from "../../../lib/constants/flightFilters";
import { flightAside } from "../../../lib/constants/resultsAside";

// Client wrapper: holds the card renderer (a function can't be passed from a server page)
const FlightResults = ({ flights, query, notice }) => (
    <SearchResults
        items={flights}
        groups={flightFilterGroups}
        sorts={flightSorts}
        defaultSort="price"
        priceOf={flightPriceOf}
        noun="flights"
        aside={flightAside}
        notice={notice}
        renderItem={(flight) => <FlightResultCard key={flight.id} flight={flight} query={query} />}
    />
);

export default FlightResults;
