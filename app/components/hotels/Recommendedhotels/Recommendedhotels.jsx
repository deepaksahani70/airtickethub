import { recommendedHotels } from "../../../../lib/constants/hotelData";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import HotelCard from "../HotelCard/HotelCard";
import styles from "./Recommendedhotels.module.css"

const RecommendedHotels = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <SectionHeading
                    title="Recommended Hotels"
                    subtitle="Handpicked stays for your perfect getaway"
                    action={{ href: "/hotels/search", label: "View All" }}
                />

                <div className={styles.grid}>
                    {recommendedHotels.map((hotel) => (
                        <HotelCard key={hotel.id} {...hotel} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RecommendedHotels;