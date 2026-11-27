
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import HotelSearchForm from "@/app/components/search/Hotels/HotelSearchForm";
import HotelResults from "@/app/components/hotels/HotelResults";
import EmptyState from "@/app/components/common/EmptyState/EmptyState";
import { parseHotelParams, searchHotels } from "../../../../lib/services/hotelService";
import { fromISODate } from "../../../../lib/utils/dateHelpers";
import { formatShortDay } from "../../../../lib/utils/searchHelpers";

export async function generateMetadata({ searchParams }) {
    const params = parseHotelParams(await searchParams);
    return {
        title: `Hotels in ${params.city} | AirTicketHub`,
        description: `Compare hotels in ${params.city} and book at the best price.`,
        robots: { index: false },
    };
}

const HotelSearchPage = async ({ searchParams }) => {
    const params = parseHotelParams(await searchParams);

    // API later: only searchHotels() changes
    const { items, meta } = await searchHotels(params);

    const query = new URLSearchParams({
        city: params.city,
        checkin: params.checkin,
        checkout: params.checkout,
        rooms: String(params.rooms),
        adults: String(params.adults),
        children: String(params.children),
    }).toString();

    const guests = params.adults + params.children;

    return (
        <>
            <ResultsBanner
                image="/images/hotels/hotel-banner.webp"
                title={`Hotels in ${meta.city}`}
                meta={[
                    `${formatShortDay(fromISODate(params.checkin))} - ${formatShortDay(fromISODate(params.checkout))} (${meta.nights} night${meta.nights > 1 ? "s" : ""})`,
                    `${params.rooms} Room${params.rooms > 1 ? "s" : ""}, ${guests} Guest${guests > 1 ? "s" : ""}`,
                ]}
                slotStyle="plain"
                overlap={48}
            >
                <HotelSearchForm initial={{ ...params }} />
            </ResultsBanner>

            {meta.cityFound ? (
                <HotelResults key={`${query}-${params.type}`} hotels={items} query={query} type={params.type} amenityLabels={meta.amenityLabels} />
            ) : (
                <div className="container" style={{ padding: "32px 20px 80px" }}>
                    <EmptyState
                        title={`No hotels found for "${params.city}"`}
                        text="We could not find this destination in the demo data. Try Goa, Mumbai, Delhi, Jaipur or Bengaluru."
                        action={{ label: "Back to hotels", href: "/hotels" }}
                    />
                </div>
            )}
        </>
    );
};

export default HotelSearchPage;
