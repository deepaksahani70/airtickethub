import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiFlightTakeoffLine } from "react-icons/ri";
import styles from "./FlightRouteCard.module.css";

const FlightRouteCard = ({ from, to, fromCode, toCode, duration, price, image, href }) => {
    return (
        <Link href={href} className={styles.card}>
            <div className={` ${styles.media} ${image ? "" : styles.noImage}`}>
                {image && (
                    <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(max-width: 767px) 80vw, (max-width: 1199px) 50vw, 25vw"
                        className={styles.image}
                    />
                )}
                <span className={styles.shade} />
                <span className={styles.codes}>
                    {fromCode}
                    <RiFlightTakeoffLine aria-hidden="true" />
                    {toCode}
                </span>
            </div>

            <div className={styles.body}>
                <h3 className={styles.route}>
                    {from} <RiArrowRightLine aria-hidden="true" /> {to}
                </h3>
                <p className={styles.meta}>Approx. {duration}</p>
                <div className={styles.footer}>
                    <span className={styles.price}>
                        <small>From</small>
                        <strong>₹{price.toLocaleString("en-IN")}</strong>
                    </span>
                    <span className={styles.arrow}>
                        <RiArrowRightLine />
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default FlightRouteCard;