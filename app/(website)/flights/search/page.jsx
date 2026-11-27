
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import FareDateStrip from "@/app/components/flights/FareDateStrip/FareDateStrip";
import FlightResults from "@/app/components/flights/FlightResults";
import { getAirport, getFareCalendar, parseFlightParams, searchFlights } from "../../../../lib/services/flightService";
import { fromISODate } from "../../../../lib/utils/dateHelpers";
import { flightQueryString, formatLongDay } from "../../../../lib/utils/searchHelpers";

const TRIP_LABEL = { oneway: "One Way", roundtrip: "Round Trip", multicity: "Multi City" };

// Next 16: searchParams is a Promise
export async function generateMetadata({ searchParams }) {
    const params = parseFlightParams(await searchParams);
    const from = getAirport(params.from)?.city ?? params.from;
    const to = getAirport(params.to)?.city ?? params.to;
    return {
        title: `${from} to ${to} Flights | AirTicketHub`,
        description: `Compare flights from ${from} to ${to} and book at the lowest fare.`,
        robots: { index: false },
    };
}

const FlightSearchPage = async ({ searchParams }) => {
    const params = parseFlightParams(await searchParams);

    // API later: only the two service functions change
    const [{ items }, fares] = await Promise.all([searchFlights(params), getFareCalendar(params)]);

    const from = getAirport(params.from);
    const to = getAirport(params.to);
    const query = flightQueryString(params);
    const travellers = params.adults + params.children + params.infants;

    const meta = [
        formatLongDay(fromISODate(params.depart)),
        `${travellers} Traveller${travellers > 1 ? "s" : ""}`,
        params.cabin,
    ];
    if (params.return) meta.splice(1, 0, `Return ${formatLongDay(fromISODate(params.return))}`);

    const notice =
        params.trip === "roundtrip"
            ? "Showing onward flights. Select one to continue with your return flight."
            : params.trip === "multicity"
                ? "Showing flights for the first leg of your multi-city trip."
                : undefined;

    return (
        <>
            <ResultsBanner
                image="/images/banner-img.png"
                back={{ href: "/flights", label: "Back to Search" }}
                title={`${from?.city ?? params.from} → ${to?.city ?? params.to}`}
                badge={TRIP_LABEL[params.trip]}
                meta={meta}
                overlap={48}
            >
                {params.trip !== "multicity" && <FareDateStrip fares={fares} params={params} />}
            </ResultsBanner>

            {/* key = full query -> filters reset on a new search */}
            <FlightResults key={query} flights={items} query={query} notice={notice} />
        </>
    );
};

export default FlightSearchPage;
