import { destinations } from "../../../../lib/constants/homeData";
import DestinationCard from "../../common/DestinationCard/DestinationCard";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import styles from "./Populardestinations.module.css";

const PopularDestinations = () => {
    return (
        <section className="section">
            <div className="container">
                <SectionHeading
                    title="Popular Destinations"
                    subtitle="Explore top destinations with the best deals"
                    action={{ href: "/flights", label: "View All Destinations" }}
                />

                <div className={styles.grid}>
                    {destinations.map((destination) => (
                        <DestinationCard key={destination.id} {...destination} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularDestinations;