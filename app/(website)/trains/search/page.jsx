
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import TrainSearchForm from "@/app/components/search/TrainSearchForm/TrainSearchForm";
import TrainResults from "@/app/components/trains/TrainResults";
import { getStation, parseTrainParams, searchTrains } from "../../../../lib/services/trainService";
import { fromISODate } from "../../../../lib/utils/dateHelpers";
import { formatLongDay } from "../../../../lib/utils/searchHelpers";

export async function generateMetadata({ searchParams }) {
    const params = parseTrainParams(await searchParams);
    const from = getStation(params.from).city;
    const to = getStation(params.to).city;
    return {
        title: `${from} to ${to} Trains | AirTicketHub`,
        description: `Check trains from ${from} to ${to}, compare classes and book your tickets.`,
        robots: { index: false },
    };
}

const TrainSearchPage = async ({ searchParams }) => {
    const params = parseTrainParams(await searchParams);

    // API later: only searchTrains() changes
    const { items } = await searchTrains(params);

    const from = getStation(params.from);
    const to = getStation(params.to);
    const query = new URLSearchParams({ from: params.from, to: params.to, date: params.date }).toString();

    return (
        <>
            <ResultsBanner
                image="/images/trains/train-banner.webp"
                title={`${from.city} → ${to.city} Trains`}
                meta={[formatLongDay(fromISODate(params.date))]}
                slotStyle="plain"
                overlap={48}
            >
                <TrainSearchForm initial={{ from: params.from, to: params.to, date: params.date, classId: params.classId }} />
            </ResultsBanner>

            <TrainResults key={`${query}-${params.classId}`} trains={items} query={query} initialClass={params.classId} />
        </>
    );
};

export default TrainSearchPage;
