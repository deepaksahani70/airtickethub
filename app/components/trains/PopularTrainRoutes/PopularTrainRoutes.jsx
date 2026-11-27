import { popularTrains } from "../../../../lib/constants/trainData";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import TrainRouteCard from "../TrainRouteCard/TrainRouteCard";
import styles from "./PopularTrainRoutes.module.css";

const PopularTrainRoutes = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <SectionHeading
                    title="Popular Train Routes"
                    action={{ href: "/trains/search", label: "View All" }}
                />

                <div className={styles.grid}>
                    {popularTrains.map((train) => (
                        <TrainRouteCard key={train.id} {...train} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularTrainRoutes;