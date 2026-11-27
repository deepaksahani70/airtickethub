"use client";

import SearchResults from "../search/SearchResults/SearchResults";
import TrainResultCard from "./TrainResultCard/TrainResultCard";
import { trainFilterGroups, trainPriceOf, trainSorts } from "../../../lib/constants/trainFilters";
// import { trainAside } from "../../../lib/constants/resultsAside";

// initialClass = ?class=3A from the search form -> starts with that Class filter ticked
const TrainResults = ({ trains, query, initialClass }) => (
    <SearchResults
        items={trains}
        groups={trainFilterGroups}
        sorts={trainSorts}
        defaultSort="departure"
        initialValues={initialClass && initialClass !== "ALL" ? { classes: [initialClass] } : undefined}
        priceOf={trainPriceOf}
        noun="trains"
        // aside={trainAside}
        renderItem={(train, values) => <TrainResultCard key={train.id} train={train} query={query} values={values} />}
    />
);

export default TrainResults;
