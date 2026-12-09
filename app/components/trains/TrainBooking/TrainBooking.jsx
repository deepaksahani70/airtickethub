"use client";

import { useState } from "react";
import { RiAddLine, RiArmchairLine, RiSubtractLine, RiTicket2Line, RiUserLine } from "react-icons/ri";
import ChoiceCards from "../../details/ChoiceCards/ChoiceCards";
import DetailLayout from "../../details/DetailLayout/DetailLayout";
import DetailSection from "../../details/DetailSection/DetailSection";
import PriceSummary from "../../details/PriceSummary/PriceSummary";
import { trainFare } from "../../../../lib/utils/fareCalc";
import styles from "./TrainBooking.module.css";

const MAX_PASSENGERS = 6;

/*
  Client part of the train details page: pick class, quota and passengers -> price updates live.
    train      from getTrainById()
    before     server-rendered header node (train name, times)
    children   server-rendered sections shown below (schedule, info, rules)
*/
const TrainBooking = ({ train, initialClass, before, children }) => {
    const firstClass = train.classes.find((item) => item.id === initialClass) ?? train.classes[0];
    const [classId, setClassId] = useState(firstClass.id);
    const [quota, setQuota] = useState(train.quotas[0]);
    const [passengers, setPassengers] = useState(1);

    const selected = train.classes.find((item) => item.id === classId);
    const fare = trainFare(selected.fare, classId, quota, passengers);

    const bookingQuery = new URLSearchParams({
        type: "train",
        id: train.id,
        date: train.date,
        class: classId,
        quota,
        passengers: String(passengers),
    });

    return (
        <DetailLayout
            aside={
                <PriceSummary
                    title="Fare Summary"
                    top={`${selected.name} - ${quota} quota - ${selected.availability}`}
                    rows={fare.rows}
                    total={{ label: "Total", value: fare.total }}
                    cta={{ label: "Book Now", href: `/booking?${bookingQuery.toString()}` }}
                    footnote="Availability can change until you pay."
                />
            }
        >
            {before}

            <DetailSection title="Choose Class" icon={RiArmchairLine}>
                <ChoiceCards
                    name="train-class"
                    value={classId}
                    onChange={setClassId}
                    options={train.classes.map((item) => ({
                        id: item.id,
                        title: `${item.name} (${item.id})`,
                        subtitle: "per passenger",
                        price: item.fare,
                        status: item.availability,
                        statusTone: item.availability.startsWith("AVL") ? "good" : "warn",
                    }))}
                />
            </DetailSection>

            <DetailSection title="Quota & Passengers" icon={RiTicket2Line}>
                <div className={styles.row}>
                    <span className={styles.label}>Quota</span>
                    <div className={styles.chips} role="radiogroup" aria-label="Quota">
                        {train.quotas.map((name) => (
                            <button
                                key={name}
                                type="button"
                                role="radio"
                                aria-checked={quota === name}
                                className={`${styles.chip} ${quota === name ? styles.on : ""}`}
                                onClick={() => setQuota(name)}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.row}>
                    <span className={styles.label}>
                        <RiUserLine size={16} aria-hidden="true" /> Passengers
                    </span>
                    <div className={styles.stepper}>
                        <button type="button" onClick={() => setPassengers((n) => Math.max(1, n - 1))} disabled={passengers <= 1} aria-label="Fewer passengers">
                            <RiSubtractLine size={18} />
                        </button>
                        <output aria-live="polite">{passengers}</output>
                        <button type="button" onClick={() => setPassengers((n) => Math.min(MAX_PASSENGERS, n + 1))} disabled={passengers >= MAX_PASSENGERS} aria-label="More passengers">
                            <RiAddLine size={18} />
                        </button>
                    </div>
                </div>
            </DetailSection>

            {children}
        </DetailLayout>
    );
};

export default TrainBooking;
