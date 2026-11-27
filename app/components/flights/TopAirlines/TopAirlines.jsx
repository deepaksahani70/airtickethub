import Link from "next/link";
import { airlines } from "../../../../lib/constants/flightData";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import styles from "./TopAirlines.module.css";

// Text badges (airline code) instead of logos - add real logos later if you have the rights to use them.
const TopAirlines = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <SectionHeading
                    title="Search by Airline"
                    subtitle="Pick an airline to see its flights and fares"
                />

                <ul className={styles.grid}>
                    {airlines.map((airline) => (
                        <li key={airline.id}>
                            <Link href={airline.href} className={styles.card}>
                                <span className={`${styles.badge} ${styles[airline.tone]}`}>
                                    {airline.id}
                                </span>
                                <span className={styles.text}>
                                    <strong>{airline.name}</strong>
                                    <small>{airline.type}</small>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default TopAirlines;