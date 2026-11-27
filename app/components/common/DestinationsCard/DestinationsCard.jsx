import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiMapPinFill } from "react-icons/ri";
// import { hotelDestinations } from "../../../../lib/constants/hotelData";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import styles from "./DestinationsCard.module.css";

const DestinationsCard = ({
    title,
    viewAllHref,
    viewAllLabel = "View All",
    destinations = [],
    itemLabel
}) => {
    return (
        <section className={styles.section}>
            <div className="container">
                <SectionHeading
                    title={title}
                    action={{
                        href: viewAllHref,
                        label: viewAllLabel
                    }}
                />

                <div className={styles.grid}>
                    {destinations.map((place) => {
                        const { id, href, image, alt, name, count } = place;
                        return <Link key={id} href={href} className={styles.tile}>
                            <Image
                                src={image}
                                alt={alt || "image"}
                                fill
                                sizes="(max-width: 767px) 70vw, (max-width: 1199px) 33vw, 20vw"
                                className={styles.image}
                            />
                            <span className={styles.shade} />
                            <span className={styles.info}>
                                <span className={styles.name}>
                                    <RiMapPinFill />
                                    {name}
                                </span>
                                <span className={styles.count}>{count} {itemLabel}</span>
                            </span>
                            <span className={styles.arrow}>
                                <RiArrowRightLine />
                            </span>
                        </Link>
                    })}
                </div>
            </div>
        </section>
    );
};
export default DestinationsCard;