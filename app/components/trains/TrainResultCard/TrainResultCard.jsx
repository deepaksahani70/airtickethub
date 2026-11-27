import Image from "next/image";
import Link from "next/link";
import { RiStarFill, RiTrainLine } from "react-icons/ri";
import { formatINR } from "../../../../lib/utils/formatCurrency";
import { formatDuration } from "../../../../lib/utils/timeUtils";
import { getShownFare } from "../../../../lib/constants/trainFilters";
import styles from "./TrainResultCard.module.css";

// `values` = current filter values (so the price follows the selected Class filter)
const TrainResultCard = ({ train, query, values }) => {
    const shown = getShownFare(train, values);
    const selected = values?.classes ?? [];

    return (
        <article className={styles.card}>
            <div className={styles.photo}>
                {train.image ? (
                    <Image src={train.image} alt="" fill sizes="(max-width: 767px) 100vw, 200px" className={styles.img} />
                ) : (
                    <span className={styles.noImage} aria-hidden="true">
                        <RiTrainLine size={40} />
                    </span>
                )}
                <span className={styles.type}>{train.type}</span>
            </div>

            <div className={styles.body}>
                <div className={styles.top}>
                    <div>
                        <h3 className={styles.name}>{train.name}</h3>
                        <span className={styles.number}>#{train.number}</span>
                    </div>
                    <span className={styles.rating}>
                        <RiStarFill size={13} /> {train.rating.toFixed(1)}
                        <small>({train.reviewsLabel})</small>
                    </span>
                </div>

                <div className={styles.route}>
                    <div className={styles.point}>
                        <strong>{train.departs}</strong>
                        <span>{train.from.name}</span>
                    </div>
                    <div className={styles.middle}>
                        <span>{formatDuration(train.durationMinutes)}</span>
                        <span className={styles.line}>
                            <RiTrainLine size={15} />
                        </span>
                        <span>{train.haltsLabel}</span>
                    </div>
                    <div className={`${styles.point} ${styles.right}`}>
                        <strong>
                            {train.arrives}
                            {train.arrivalDayOffset > 0 && <sup className={styles.offset}>+{train.arrivalDayOffset}</sup>}
                        </strong>
                        <span>{train.to.name}</span>
                    </div>
                </div>

                <ul className={styles.classes}>
                    {train.classes.map((item) => (
                        <li key={item.id} className={`${styles.chip} ${selected.includes(item.id) ? styles.chipOn : ""}`}>
                            <b>{item.id}</b> {formatINR(item.fare)}
                            <small className={item.availability.startsWith("AVL") ? styles.avl : styles.wl}>{item.availability}</small>
                        </li>
                    ))}
                </ul>
            </div>

            <div className={styles.buy}>
                <span className={styles.from}>{shown.id} fare from</span>
                <strong className={styles.price}>{formatINR(shown.fare)}</strong>
                <span className={styles.per}>per passenger</span>
                <Link href={`/trains/${encodeURIComponent(train.id)}?${query}&class=${shown.id}`} className="btn btn-primary">
                    Book Now
                </Link>
            </div>
        </article>
    );
};

export default TrainResultCard;
