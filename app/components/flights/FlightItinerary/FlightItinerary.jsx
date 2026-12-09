import { RiPlaneLine } from "react-icons/ri";
import VerticalTimeline from "../../details/VerticalTimeline/VerticalTimeline";
import { formatDuration } from "../../../../lib/utils/timeUtils";
import { fromISODate } from "../../../../lib/utils/dateHelpers";
import { formatLongDay } from "../../../../lib/utils/searchHelpers";
import styles from "./FlightItinerary.module.css";

// flight + segments come from getFlightById()
const FlightItinerary = ({ flight, segments }) => {
    const items = [];

    segments.forEach((segment, index) => {
        items.push({
            time: segment.departs,
            title: `${segment.from.city} (${segment.from.code})`,
            text: segment.from.airport,
            meta: `${flight.airline.name} ${segment.flightNumber} - ${formatDuration(segment.durationMinutes)} flight`,
        });
        items.push({
            time: segment.arrives,
            subTime: index === segments.length - 1 && flight.arrivalDayOffset > 0 ? `+${flight.arrivalDayOffset} day` : undefined,
            title: `${segment.to.city} (${segment.to.code})`,
            text: segment.to.airport,
            tone: index === segments.length - 1 ? "end" : undefined,
        });
        if (segment.layoverMinutes) {
            items.push({ time: "", title: `Layover ${formatDuration(segment.layoverMinutes)} at ${segment.to.city}`, tone: "layover" });
        }
    });

    return (
        <>
            <div className={styles.head}>
                <span className={styles.logo}>{flight.airline.code}</span>
                <div>
                    <strong className={styles.name}>
                        {flight.airline.name} <span>{flight.flightNumber}</span>
                    </strong>
                    <span className={styles.sub}>
                        {formatLongDay(fromISODate(flight.date))} - {flight.cabin}
                    </span>
                </div>
                <span className={styles.pill}>
                    <RiPlaneLine size={14} />
                    {flight.stopLabel} - {formatDuration(flight.durationMinutes)}
                </span>
            </div>

            <VerticalTimeline items={items} />
        </>
    );
};

export default FlightItinerary;
