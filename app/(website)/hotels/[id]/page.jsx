import { RiCheckLine, RiFileList3Line, RiMapPinRangeLine, RiSparklingLine } from "react-icons/ri";
import Accordion from "@/app/components/common/Accordion/Accordion";
import EmptyState from "@/app/components/common/EmptyState/EmptyState";
import DetailSection from "@/app/components/details/DetailSection/DetailSection";
import HotelBooking from "@/app/components/hotels/HotelBooking/HotelBooking";
import HotelOverview from "@/app/components/hotels/HotelOverview/HotelOverview";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import {
    getHotelById,
    parseHotelParams,
    //  getAllStaticHotelIds
} from "../../../../lib/services/hotelService";
import { formatShortDay } from "../../../../lib/utils/searchHelpers";
import { fromISODate } from "../../../../lib/utils/dateHelpers";

export async function generateMetadata({ params, searchParams }) {
    const [{ id }, query] = await Promise.all([params, searchParams]);
    const details = await getHotelById(decodeURIComponent(id), query);
    return {
        title: details ? `${details.hotel.name}, ${details.hotel.city} | AirTicketHub` : "Hotel not found | AirTicketHub",
        robots: { index: false },
    };
}

// export function getAllStaticHotelIds() {
//     return getAllStaticHotelIds();
// }

const HotelDetailsPage = async ({ params, searchParams }) => {
    const [{ id }, query] = await Promise.all([params, searchParams]);
    const hotelId = decodeURIComponent(id);

    // API later: only getHotelById() changes
    const details = await getHotelById(hotelId, query);

    const cityFromId = hotelId.split("-")[0];
    const parsed = parseHotelParams({ ...query, city: details?.hotel.city ?? cityFromId });
    const searchUrl = `/hotels/search?${new URLSearchParams({
        city: parsed.city,
        checkin: parsed.checkin,
        checkout: parsed.checkout,
        rooms: String(parsed.rooms),
        adults: String(parsed.adults),
        children: String(parsed.children),
    })}`;

    if (!details) {
        return (
            <div className="container" style={{ padding: "64px 20px 96px" }}>
                <EmptyState title="Hotel not found" text="This hotel is not available for the selected dates. Please search again." action={{ label: "Back to search", href: searchUrl }} />
            </div>
        );
    }

    const { hotel, description, highlights, policies, nearby, amenityLabels } = details;

    return (
        <>
            <ResultsBanner
                back={{ href: searchUrl, label: "Back to results" }}
                title={hotel.name}
                badge={`${hotel.stars} Star`}
                meta={[hotel.location, `${formatShortDay(fromISODate(details.params.checkin))} - ${formatShortDay(fromISODate(details.params.checkout))}`]}
                overlap={0}
            />

            <HotelBooking
                key={hotel.id}
                details={details}
                before={<HotelOverview hotel={hotel} description={description} highlights={highlights} />}
            >
                <DetailSection title="Amenities" icon={RiSparklingLine}>
                    <ul style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12, margin: 0, padding: 0, listStyle: "none" }}>
                        {hotel.amenities.map((key) => (
                            <li key={key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "var(--font-sm)", color: "var(--text)" }}>
                                <RiCheckLine size={18} color="var(--success)" aria-hidden="true" />
                                {amenityLabels[key] ?? key}
                            </li>
                        ))}
                    </ul>
                </DetailSection>

                <DetailSection title="Nearby" icon={RiMapPinRangeLine}>
                    <ul style={{ display: "grid", gap: 10, margin: 0, padding: 0, listStyle: "none" }}>
                        {nearby.map((place) => (
                            <li key={place.name} style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--font-sm)", color: "var(--text)" }}>
                                <span>{place.name}</span>
                                <strong style={{ color: "var(--text-dark)" }}>{place.distance}</strong>
                            </li>
                        ))}
                    </ul>
                </DetailSection>

                <DetailSection title="Hotel Policies" icon={RiFileList3Line}>
                    <Accordion items={policies.map((rule) => ({ title: rule.title, content: rule.text }))} defaultOpen={0} />
                </DetailSection>
            </HotelBooking>
        </>
    );
};

export default HotelDetailsPage;
