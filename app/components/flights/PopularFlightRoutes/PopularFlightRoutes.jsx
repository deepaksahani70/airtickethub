"use client";

import { Tabs } from "radix-ui";
import { domesticRoutes, internationalRoutes } from "../../../../lib/constants/flightData";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import FlightRouteCard from "../FlightRouteCard/FlightRouteCard";
import styles from "./PopularFlightRoutes.module.css";

const GROUPS = [
    { id: "domestic", label: "Domestic", routes: domesticRoutes },
    { id: "international", label: "International", routes: internationalRoutes },
];

// Tabs from Radix UI: arrow keys, focus and ARIA are built in.
const PopularFlightRoutes = () => {
    return (
        <section className="section">
            <div className="container">
                <Tabs.Root defaultValue="domestic">
                    <div className={styles.top}>
                        <SectionHeading
                            title="Popular Flight Routes"
                            subtitle="Fares to the routes travellers search for most"
                        />

                        <Tabs.List className={styles.list} aria-label="Route type">
                            {GROUPS.map((group) => (
                                <Tabs.Trigger key={group.id} value={group.id} className={styles.trigger}>
                                    {group.label}
                                </Tabs.Trigger>
                            ))}
                        </Tabs.List>
                    </div>

                    {GROUPS.map((group) => (
                        <Tabs.Content key={group.id} value={group.id} className={styles.content}>
                            <div className={styles.grid}>
                                {group.routes.map((route) => (
                                    <FlightRouteCard key={route.id} {...route} />
                                ))}
                            </div>
                        </Tabs.Content>
                    ))}
                </Tabs.Root>
            </div>
        </section>
    );
};

export default PopularFlightRoutes;