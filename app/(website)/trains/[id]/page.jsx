import { RiCalendarCheckLine, RiFileList3Line, RiRestaurant2Line, RiRouteLine, RiSpeedLine, RiTrainLine } from "react-icons/ri";
import Accordion from "@/app/components/common/Accordion/Accordion";
import EmptyState from "@/app/components/common/EmptyState/EmptyState";
import DetailSection from "@/app/components/details/DetailSection/DetailSection";
import InfoGrid from "@/app/components/details/InfoGrid/InfoGrid";
import VerticalTimeline from "@/app/components/details/VerticalTimeline/VerticalTimeline";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import TrainBooking from "@/app/components/trains/TrainBooking/TrainBooking";
import {
    getStation, getTrainById,
    parseTrainParams,
    //  getAllStaticTrainIds 
} from "../../../../lib/services/trainService";
import { fromISODate } from "../../../../lib/utils/dateHelpers";
import { formatDuration } from "../../../../lib/utils/timeUtils";
import { formatLongDay } from "../../../../lib/utils/searchHelpers";

const RULES = [
    { title: "Cancellation & refund", text: "Confirmed tickets can be cancelled up to 4 hours before departure. Clerkage charges apply by class; Tatkal tickets are not refundable." },
    { title: "Waiting list & RAC", text: "WL and RAC tickets are confirmed automatically if seats free up. Unconfirmed WL tickets are refunded in full after chart preparation." },
    { title: "ID proof", text: "At least one passenger must carry the original photo ID mentioned while booking. E-ticket on mobile is valid with ID." },
    { title: "Boarding", text: "Reach the station 30 minutes early. The chart is prepared about 4 hours before departure." },
];

// export function generateStaticParams() {
//     return getAllStaticTrainIds();
// }

export async function generateMetadata({ params, searchParams }) {
    const [{ id }, query] = await Promise.all([params, searchParams]);
    const details = await getTrainById(decodeURIComponent(id), query);
    return {
        title: details ? `${details.train.name} (${details.train.number}) | AirTicketHub` : "Train not found | AirTicketHub",
        robots: { index: false },
    };
}

const TrainDetailsPage = async ({ params, searchParams }) => {
    const [{ id }, query] = await Promise.all([params, searchParams]);
    const searchParamsClean = parseTrainParams(query);
    const searchUrl = `/trains/search?${new URLSearchParams({ from: searchParamsClean.from, to: searchParamsClean.to, date: searchParamsClean.date, class: searchParamsClean.classId })}`;

    // API later: only getTrainById() changes
    const details = await getTrainById(decodeURIComponent(id), query);

    if (!details) {
        return (
            <div className="container" style={{ padding: "64px 20px 96px" }}>
                <EmptyState title="Train not found" text="This train does not run on the selected route or date. Please search again." action={{ label: "Back to search", href: searchUrl }} />
            </div>
        );
    }

    const { train, schedule, runsOn, pantry, averageSpeed } = details;
    const from = getStation(train.from.code);
    const to = getStation(train.to.code);

    const timeline = schedule.map((stop, index) => ({
        time: stop.departs ?? stop.arrives,
        subTime: `Day ${stop.day}`,
        title: `${stop.name} (${stop.code})`,
        text: stop.arrives && stop.departs ? `Arr ${stop.arrives} - Dep ${stop.departs} (${stop.haltMinutes} min halt)` : stop.departs ? "Origin" : "Destination",
        meta: `${stop.distanceKm} km`,
        tone: index === schedule.length - 1 ? "end" : undefined,
    }));

    const header = (
        <DetailSection>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
                <div>
                    <strong style={{ display: "block", fontSize: "var(--font-xl)", color: "var(--text-dark)" }}>{train.name}</strong>
                    <span style={{ fontSize: "var(--font-sm)", color: "var(--text-light)" }}>
                        #{train.number} - {train.type} - {formatLongDay(fromISODate(train.date))}
                    </span>
                </div>
                <span style={{ padding: "4px 12px", fontSize: "var(--font-xs)", fontWeight: 700, color: "var(--success-dark)", background: "var(--success-light)", borderRadius: 999 }}>
                    {formatDuration(train.durationMinutes)} - {train.haltsLabel}
                </span>
            </div>
            <InfoGrid
                items={[
                    { icon: RiTrainLine, label: "Departs", value: `${train.departs} - ${from.city}` },
                    { icon: RiTrainLine, label: "Arrives", value: `${train.arrives}${train.arrivalDayOffset ? ` (+${train.arrivalDayOffset})` : ""} - ${to.city}` },
                ]}
            />
        </DetailSection>
    );

    return (
        <>
            <ResultsBanner
                back={{ href: searchUrl, label: "Back to results" }}
                title={`${from.city} → ${to.city}`}
                badge={train.type}
                meta={[`${train.name} (${train.number})`, formatLongDay(fromISODate(train.date))]}
                overlap={0}
            />

            <TrainBooking key={train.id} train={train} initialClass={details.selectedClass} before={header}>
                <DetailSection title="Train Info" icon={RiCalendarCheckLine}>
                    <InfoGrid
                        items={[
                            { icon: RiCalendarCheckLine, label: "Runs on", value: runsOn },
                            { icon: RiRestaurant2Line, label: "Pantry / catering", value: pantry ? "Available" : "Not available" },
                            { icon: RiSpeedLine, label: "Average speed", value: `${averageSpeed} km/h` },
                            { icon: RiRouteLine, label: "Distance", value: `${train.distanceKm} km` },
                        ]}
                    />
                </DetailSection>

                <DetailSection title="Route & Stops" icon={RiRouteLine}>
                    <VerticalTimeline items={timeline} />
                </DetailSection>

                <DetailSection title="Booking Rules" icon={RiFileList3Line}>
                    <Accordion items={RULES.map((rule) => ({ title: rule.title, content: rule.text }))} defaultOpen={0} />
                </DetailSection>
            </TrainBooking>
        </>
    );
};

export default TrainDetailsPage;
