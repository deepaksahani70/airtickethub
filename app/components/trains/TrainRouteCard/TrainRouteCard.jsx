import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import styles from "./TrainRouteCard.module.css";

const TrainRouteCard = ({
    tag,
    from,
    to,
    departs,
    arrives,
    nextDay,
    duration,
    stops,
    price,
    image,
    href,
}) => {
    return (
        <Link href={href} className={styles.card}>
            <div className={styles.media}>
                <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 80vw, (max-width: 1199px) 50vw, 25vw"
                    className={styles.image}
                />
                <span className={styles.tag}>{tag}</span>
            </div>

            <div className={styles.body}>
                <h3 className={styles.route}>
                    {from} <RiArrowRightLine /> {to}
                </h3>

                <p className={styles.time}>
                    {departs} <RiArrowRightLine /> {arrives}
                    {nextDay && <span className={styles.next}> (Next Day)</span>}
                </p>

                <p className={styles.meta}>
                    <span>{duration}</span>
                    <span className={styles.dot} aria-hidden="true" />
                    <span>{stops}</span>
                </p>

                <div className={styles.footer}>
                    <span className={styles.price}>₹ {price.toLocaleString("en-IN")} onwards</span>
                    <span className={styles.arrow}>
                        <RiArrowRightLine />
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default TrainRouteCard;