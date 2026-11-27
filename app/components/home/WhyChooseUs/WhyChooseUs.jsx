import Image from "next/image";
import {
    RiCalendarCheckLine,
    RiCustomerService2Line,
    RiFlightTakeoffLine,
    RiPriceTag3Line,
    RiShieldCheckLine,
    RiStarLine,
} from "react-icons/ri";
import { whyChooseUs } from "@/lib/constants/homeData";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import styles from "./WhyChooseUs.module.css"

const ICONS = {
    price: RiPriceTag3Line,
    secure: RiShieldCheckLine,
    support: RiCustomerService2Line,
    cancel: RiCalendarCheckLine,
    trust: RiStarLine,
};

const WhyChooseUs = () => {
    const { title, subtitle, features, photos } = whyChooseUs;
    return (
        <section className="section section-blue">
            <div className={`container ${styles.inner}`}>
                <div>
                    <SectionHeading title={title} subtitle={subtitle} />
                    <ul className={styles.features}>
                        {features.map((feature) => {
                            const Icon = ICONS[feature.id];
                            return (
                                <li key={feature.id} className={styles.feature}>
                                    <span className={styles.icon}>
                                        <Icon />
                                    </span>
                                    <h3 className={styles.featureTitle}>
                                        {feature.title}
                                    </h3>
                                    <p className={styles.featureText}>
                                        {feature.text}
                                    </p>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className={styles.visual} aria-hidden="true">
                    <Image src="/images/transparent/flight-transparent.png" fill className={styles.plane} alt="" />
                    {/* <RiFlightTakeoffLine /> */}

                    <span className={`${styles.photo} ${styles.photoOne}`}>
                        <Image src={photos[0]} alt="beach img" fill sizes="140px" />
                    </span>
                    <span className={`${styles.photo} ${styles.photoTwo}`}>
                        <Image src={photos[1]} alt="" fill sizes="150px" />
                    </span>
                    <span className={styles.script}>
                        Travel More,
                        <br />
                        Worry Less
                    </span>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;