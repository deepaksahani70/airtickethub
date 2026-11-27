import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import styles from "./DestinationCard.module.css";

const DestinationCard = ({ name, country, price, image, href = "/flights" }) => {
    return (
        <Link href={href} className={styles.card}>

            <div className={styles.media}>
                <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 50vw, (max-width: 1199px) 33vw, 20vw"
                    className={styles.image}
                />
            </div>
            <div className={styles.body}>
                <h3 className={styles.name}>{name}</h3>
                <span className={styles.country}>{country}</span>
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

export default DestinationCard;