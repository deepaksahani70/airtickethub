import Link from "next/link";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import { formatINR } from "../../../../lib/utils/formatCurrency";
import { fromISODate, toISODate } from "../../../../lib/utils/dateHelpers";
import { addDays, flightQueryString, formatShortDay } from "../../../../lib/utils/searchHelpers";
import styles from "./FareDateStrip.module.css";

// 5 dates with the lowest fare for each. fares = [{ iso, price }], params = parsed flight params
const FareDateStrip = ({ fares, params }) => {
    const href = (iso) => `/flights/search?${flightQueryString(params, { depart: iso })}`;
    const today = toISODate(new Date());
    const prev = toISODate(addDays(fromISODate(params.depart), -5));
    const next = toISODate(addDays(fromISODate(params.depart), 5));
    const prevDisabled = fares[0]?.iso <= today;

    return (
        <nav className={styles.strip} aria-label="Fares by date">
            {prevDisabled ? (
                <span className={`${styles.arrow} ${styles.off}`} aria-hidden="true">
                    <RiArrowLeftSLine size={22} />
                </span>
            ) : (
                <Link href={href(prev < today ? today : prev)} className={styles.arrow} aria-label="Earlier dates">
                    <RiArrowLeftSLine size={22} />
                </Link>
            )}

            <ul className={styles.days}>
                {fares.map((fare) => {
                    const active = fare.iso === params.depart;
                    return (
                        <li key={fare.iso}>
                            <Link href={href(fare.iso)} className={`${styles.day} ${active ? styles.active : ""}`} aria-current={active ? "date" : undefined}>
                                <span className={styles.date}>{formatShortDay(fromISODate(fare.iso))}</span>
                                <strong className={styles.price}>{formatINR(fare.price)}</strong>
                            </Link>
                        </li>
                    );
                })}
            </ul>

            <Link href={href(next)} className={styles.arrow} aria-label="Later dates">
                <RiArrowRightSLine size={22} />
            </Link>
        </nav>
    );
};

export default FareDateStrip;
