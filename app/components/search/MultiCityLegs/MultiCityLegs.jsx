"use client";

import { useRef } from "react";
import {
    RiAddLine,
    RiCloseLine,
    RiFlightLandLine,
    RiFlightTakeoffLine,
} from "react-icons/ri";
import LocationSearch from "../Locationsearch/Locationsearch";
import TravelDatePicker from "../Traveldatepicker/Traveldatepicker";
import styles from "../Flightsearchform/Flightsearchform.module.css";

const MAX_LEGS = 5;

const MultiCityLegs = ({ legs, setLegs, minDate, onComplete }) => {
    // handles.current[legId] = { from, to, date } (imperative refs of the fields)
    const handles = useRef({});

    const setHandle = (legId, key) => (handle) => {
        handles.current[legId] = { ...handles.current[legId], [key]: handle };
    };

    const goTo = (legId, key) => {
        const handle = handles.current[legId]?.[key];
        if (!handle) return;
        if (key === "date") handle.open();
        else handle.focus();
    };

    const handleFrom = (leg, airport) => {
        setLegs((prev) =>
            prev.map((item) =>
                item.id === leg.id ? { ...item, from: airport } : item
            )
        );
        goTo(leg.id, "to");
    };

    const handleTo = (leg, index, airport) => {
        setLegs((prev) =>
            prev.map((item, i) => {
                if (item.id === leg.id) return { ...item, to: airport };
                // next flight starts where this one ends
                if (i === index + 1 && !item.from) {
                    return { ...item, from: airport };
                }
                return item;
            })
        );
        goTo(leg.id, "date");
    };

    const handleDate = (leg, index, date) => {
        setLegs((prev) =>
            prev.map((item, i) => {
                if (item.id === leg.id) return { ...item, date };
                // later flights can't be before this one
                if (i > index && item.date && item.date < date) {
                    return { ...item, date: null };
                }
                return item;
            })
        );

        const next = legs[index + 1];
        if (next) goTo(next.id, next.from ? "to" : "from");
        else onComplete?.();
    };

    const addLeg = () => {
        if (legs.length >= MAX_LEGS) return;
        const last = legs[legs.length - 1];
        setLegs([
            ...legs,
            { id: `leg-${Date.now()}`, from: last.to, to: null, date: null },
        ]);
    };

    const removeLeg = (legId) => {
        setLegs(legs.filter((leg) => leg.id !== legId));
    };

    return (
        <>
            <div className={styles.legs}>
                {legs.map((leg, index) => (
                    <div key={leg.id} className={styles.legRow}>
                        <LocationSearch
                            ref={setHandle(leg.id, "from")}
                            id={`multi-from-${leg.id}`}
                            label="From"
                            hideLabel={index > 0}
                            icon={<RiFlightTakeoffLine />}
                            value={leg.from}
                            excludeCode={leg.to?.code}
                            onSelect={(airport) => handleFrom(leg, airport)}
                        />
                        <LocationSearch
                            ref={setHandle(leg.id, "to")}
                            id={`multi-to-${leg.id}`}
                            label="To"
                            hideLabel={index > 0}
                            icon={<RiFlightLandLine />}
                            value={leg.to}
                            excludeCode={leg.from?.code}
                            onSelect={(airport) => handleTo(leg, index, airport)}
                        />
                        <TravelDatePicker
                            ref={setHandle(leg.id, "date")}
                            id={`multi-date-${leg.id}`}
                            label="Departure"
                            hideLabel={index > 0}
                            value={leg.date}
                            minDate={
                                index === 0
                                    ? minDate
                                    : (legs[index - 1].date ?? minDate)
                            }
                            align={index === 0 ? "left" : "right"}
                            onChange={(date) => handleDate(leg, index, date)}
                        />
                        <div className={styles.legAction}>
                            {index >= 2 && (
                                <button
                                    type="button"
                                    className={styles.removeLeg}
                                    aria-label={`Remove flight ${index + 1}`}
                                    onClick={() => removeLeg(leg.id)}
                                >
                                    <RiCloseLine />
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                className={styles.addLeg}
                onClick={addLeg}
                disabled={legs.length >= MAX_LEGS}
            >
                <RiAddLine />
                Add another flight
            </button>
        </>
    );
};

export default MultiCityLegs;