import { RiBriefcase4Line, RiFileList3Line, RiLuggageDepositLine, RiRestaurant2Line, RiRouteLine, RiShieldCheckLine } from "react-icons/ri";
import Accordion from "@/app/components/common/Accordion/Accordion";
import EmptyState from "@/app/components/common/EmptyState/EmptyState";
import DetailLayout from "@/app/components/details/DetailLayout/DetailLayout";
import DetailSection from "@/app/components/details/DetailSection/DetailSection";
import InfoGrid from "@/app/components/details/InfoGrid/InfoGrid";
import PriceSummary from "@/app/components/details/PriceSummary/PriceSummary";
import FlightItinerary from "@/app/components/flights/FlightItinerary/FlightItinerary";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import {
    getFlightById,
    parseFlightParams,
    //  getAllStaticFlightIds 
} from "../../../../lib/services/flightService";
import { flightQueryString } from "../../../../lib/utils/searchHelpers";

// Next 16: params and searchParams are Promises
export async function generateMetadata({ params, searchParams }) {
    const [{ id }, query] = await Promise.all([params, searchParams]);
    const details = await getFlightById(decodeURIComponent(id), query);
    return {
        title: details ? `${details.flight.from.city} to ${details.flight.to.city} - ${details.flight.airline.name} | AirTicketHub` : "Flight not found | AirTicketHub",
        robots: { index: false },
    };
}

// export function generateStaticParams() {
//     return getAllStaticFlightIds();
// }

const FlightDetailsPage = async ({ params, searchParams }) => {
    const [{ id }, query] = await Promise.all([params, searchParams]);
    const flightId = decodeURIComponent(id);

    // API later: only getFlightById() changes
    const details = await getFlightById(flightId, query);
    const searchUrl = `/flights/search?${flightQueryString(parseFlightParams(query))}`;

    if (!details) {
        return (
            <div className="container" style={{ padding: "64px 20px 96px" }}>
                <EmptyState
                    title="This flight is no longer available"
                    text="The fare may have changed or the link has expired. Please search again."
                    action={{ label: "Back to search", href: searchUrl }}
                />
            </div>
        );
    }

    const { flight, segments, baggage, fareRules, fare, travellers } = details;
    const count = travellers.adults + travellers.children + travellers.infants;
    const bookingQuery = new URLSearchParams({ type: "flight", id: flight.id, adults: String(travellers.adults), children: String(travellers.children), infants: String(travellers.infants), cabin: flight.cabin });

    return (
        <>
            <ResultsBanner
                back={{ href: searchUrl, label: "Back to results" }}
                title={`${flight.from.city} → ${flight.to.city}`}
                badge={flight.stopLabel}
                meta={[`${flight.airline.name} ${flight.flightNumber}`, flight.cabin]}
                overlap={0}
            />

            <DetailLayout
                aside={
                    <PriceSummary
                        title="Fare Summary"
                        top={`${flight.from.code} → ${flight.to.code} - ${count} traveller${count > 1 ? "s" : ""}`}
                        rows={fare.rows}
                        total={{ label: "Total (incl. taxes)", value: fare.total }}
                        cta={{ label: "Continue to Book", href: `/booking?${bookingQuery.toString()}` }}
                        footnote="No hidden charges. Pay securely on the next step."
                    />
                }
            >
                <DetailSection title="Flight Details" icon={RiRouteLine}>
                    <FlightItinerary flight={flight} segments={segments} />
                </DetailSection>

                <DetailSection title="Baggage & Inclusions" icon={RiBriefcase4Line}>
                    <InfoGrid
                        items={[
                            { icon: RiBriefcase4Line, label: "Cabin baggage", value: baggage.cabin.replace(" Cabin", "") },
                            { icon: RiLuggageDepositLine, label: "Check-in baggage", value: baggage.checkin.replace(" Check-in", "") },
                            { icon: RiRestaurant2Line, label: "Meal", value: baggage.meal },
                            { icon: RiShieldCheckLine, label: "Cabin class", value: flight.cabin },
                        ]}
                    />
                </DetailSection>

                <DetailSection title="Fare Rules" icon={RiFileList3Line}>
                    <Accordion items={fareRules.map((rule) => ({ title: rule.title, content: rule.text }))} defaultOpen={0} />
                </DetailSection>
            </DetailLayout>
        </>
    );
};

export default FlightDetailsPage;
