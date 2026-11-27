import Link from "next/link";
import { RiFlightTakeoffLine, RiHotelLine, RiTrainLine } from "react-icons/ri";
import styles from "./Searchtabs.module.css";

const TABS = [
    { id: "flights", label: "Flights", href: "/flights", Icon: RiFlightTakeoffLine },
    { id: "hotels", label: "Hotels", href: "/hotels", Icon: RiHotelLine },
    { id: "trains", label: "Trains", href: "/trains", Icon: RiTrainLine },
];

const SearchTabs = ({ active = "flights" }) => {
    return (
        <nav className={styles.tabs} aria-label="Search by service">
            {TABS.map(({ id, label, href, Icon }) => (
                <Link
                    key={id}
                    href={href}
                    className={`${styles.tab} ${active === id ? styles.active : ""}`}
                    aria-current={active === id ? "page" : undefined}
                >
                    <Icon />
                    {label}
                </Link>
            ))}
        </nav>
    );
};

export default SearchTabs;