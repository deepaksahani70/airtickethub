import Link from "next/link";
import { RiBriefcase4Line, RiPlaneLine, RiRestaurant2Line, RiLuggageDepositLine } from "react-icons/ri";
import { formatINR } from "../../../../lib/utils/formatCurrency";
import { formatDuration } from "../../../../lib/utils/timeUtils";
import styles from "./FlightResultCard.module.css";

const AMENITY_ICONS = { meal: RiRestaurant2Line, cabin: RiBriefcase4Line, checkin: RiLuggageDepositLine };

// One flight row. `query` = search query string, passed on to the details page.
const FlightResultCard = ({ flight, query }) => (
    <article className={styles.card}>
        {flight.badge && <span className={`${styles.tag} ${flight.badge === "Best Deal" ? styles.deal : styles.fast}`}>{flight.badge}</span>}

        <div className={styles.airline}>
            <span className={`${styles.logo} ${styles[flight.airline.tone] ?? ""}`}>{flight.airline.code}</span>
            <div>
                <strong className={styles.name}>{flight.airline.name}</strong>
                <span className={styles.number}>{flight.flightNumber}</span>
            </div>
        </div>

        <div className={styles.timeline}>
            <div className={styles.point}>
                <strong>{flight.departs}</strong>
                <span>{flight.from.code}</span>
            </div>

            <div className={styles.middle}>
                <span className={styles.duration}>{formatDuration(flight.durationMinutes)}</span>
                <span className={styles.line}>
                    <RiPlaneLine size={16} />
                </span>
                <span className={styles.stops}>{flight.stopLabel}</span>
            </div>

            <div className={`${styles.point} ${styles.right}`}>
                <strong>
                    {flight.arrives}
                    {flight.arrivalDayOffset > 0 && <sup className={styles.offset}>+{flight.arrivalDayOffset}</sup>}
                </strong>
                <span>{flight.to.code}</span>
            </div>
        </div>

        <ul className={styles.amenities} aria-label="Included">
            {flight.amenities.map((item) => {
                const Icon = AMENITY_ICONS[item.id] ?? RiBriefcase4Line;
                return (
                    <li key={item.id} title={item.label}>
                        <Icon size={15} />
                        <span>{item.label}</span>
                    </li>
                );
            })}
        </ul>

        <div className={styles.buy}>
            <strong className={styles.price}>{formatINR(flight.price)}</strong>
            <span className={styles.per}>per adult</span>
            <Link href={`/flights/${encodeURIComponent(flight.id)}?${query}`} className="btn btn-orange">
                Select
            </Link>
        </div>
    </article>
);

export default FlightResultCard;
