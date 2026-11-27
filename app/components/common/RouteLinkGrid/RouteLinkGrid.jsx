import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import SectionHeading from "../SectionHeading/SectionHeading";
import styles from "./RouteLinkGrid.module.css";

/*
  Grid of "From - To" link cards, used for trains and flights.
  routes: [{ id, from, to, fromCode, toCode, href }]
  icon:   element shown between the two city names
*/
const RouteLinkGrid = ({ title, subtitle, routes, icon, cta = "Book Now" }) => {
    return (
        <section className={styles.section}>
            <div className="container">
                <SectionHeading title={title} subtitle={subtitle} />

                <ul className={styles.grid}>
                    {routes.map((route) => (
                        <li key={route.id}>
                            <Link
                                href={route.href}
                                className={styles.card}
                                aria-label={`${cta}: ${route.from} to ${route.to}`}
                            >
                                <span className={styles.cities}>
                                    {route.from}
                                    {icon}
                                    {route.to}
                                </span>

                                <span className={styles.bottom}>
                                    <span className={styles.codes}>
                                        {route.fromCode} - {route.toCode}
                                    </span>
                                    <span className={styles.cta}>
                                        {cta}
                                        <RiArrowRightLine />
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default RouteLinkGrid;