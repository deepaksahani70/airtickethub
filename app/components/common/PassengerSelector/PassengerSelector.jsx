"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import {
    RiAddLine,
    RiArrowDownSLine,
    RiSubtractLine,
    RiUserLine,
} from "react-icons/ri";

import Button from "../Button/Button";
import fieldStyles from "../../search/SearchField.module.css";
import styles from "./Passengerselector.module.css";

export const CABIN_CLASSES = [
    "Economy",
    "Premium Economy",
    "Business",
    "First Class",
];

export const DEFAULT_TRAVELLERS = {
    adults: 1,
    children: 0,
    infants: 0,
    cabin: "Economy",
};

const MAX_TRAVELLERS = 9;

const ROWS = [
    { key: "adults", title: "Adults", hint: "12+ years", min: 1 },
    { key: "children", title: "Children", hint: "2 - 12 years", min: 0 },
    { key: "infants", title: "Infants", hint: "Under 2 years", min: 0 },
];

const summarise = ({ adults, children, infants }) => {
    const parts = [`${adults} Adult${adults > 1 ? "s" : ""}`];
    if (children) parts.push(`${children} Child${children > 1 ? "ren" : ""}`);
    if (infants) parts.push(`${infants} Infant${infants > 1 ? "s" : ""}`);
    return parts.join(", ");
};

const PassengerSelector = ({
    ref,
    label = "Passenger",
    value,
    onChange,
    onDone,
}) => {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    const total = value.adults + value.children + value.infants;

    // Parent can call ref.current.open() to show the dropdown
    useImperativeHandle(ref, () => ({
        open: () => setOpen(true),
        close: () => setOpen(false),
    }));

    useEffect(() => {
        if (!open) return;

        const handlePointerDown = (event) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target)
            ) {
                setOpen(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === "Escape") setOpen(false);
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    const canIncrease = (key) =>
        total < MAX_TRAVELLERS &&
        (key !== "infants" || value.infants < value.adults);

    const canDecrease = (row) => value[row.key] > row.min;

    const change = (key, delta) => {
        const next = { ...value, [key]: value[key] + delta };
        // every infant needs an adult
        if (key === "adults" && next.infants > next.adults) {
            next.infants = next.adults;
        }
        onChange(next);
    };

    const handleDone = () => {
        setOpen(false);
        onDone?.();
    };

    return (
        <div className={fieldStyles.wrapper} ref={wrapperRef}>
            <span className={fieldStyles.label}>{label}</span>

            <button
                type="button"
                className={`${fieldStyles.field} ${open ? fieldStyles.fieldOpen : ""}`}
                onClick={() => setOpen(!open)}
                aria-haspopup="dialog"
                aria-expanded={open}
            >
                <span className={fieldStyles.icon}>
                    <RiUserLine />
                </span>
                <span className={fieldStyles.body}>
                    <span className={fieldStyles.main}>{summarise(value)}</span>
                    <span className={fieldStyles.sub}>{value.cabin}</span>
                </span>
                <RiArrowDownSLine
                    className={`${fieldStyles.chevron} ${open ? fieldStyles.chevronOpen : ""}`}
                />
            </button>

            {open && (
                <div
                    className={styles.popover}
                    role="dialog"
                    aria-label="Select travellers and class"
                >
                    {ROWS.map((row) => (
                        <div key={row.key} className={styles.row}>
                            <div className={styles.rowText}>
                                <span className={styles.rowTitle}>
                                    {row.title}
                                </span>
                                <span className={styles.rowHint}>
                                    {row.hint}
                                </span>
                            </div>

                            <div className={styles.counter}>
                                <button
                                    type="button"
                                    className={styles.counterButton}
                                    aria-label={`Decrease ${row.title}`}
                                    disabled={!canDecrease(row)}
                                    onClick={() => change(row.key, -1)}
                                >
                                    <RiSubtractLine />
                                </button>
                                <span
                                    className={styles.count}
                                    aria-live="polite"
                                >
                                    {value[row.key]}
                                </span>
                                <button
                                    type="button"
                                    className={styles.counterButton}
                                    aria-label={`Increase ${row.title}`}
                                    disabled={!canIncrease(row.key)}
                                    onClick={() => change(row.key, 1)}
                                >
                                    <RiAddLine />
                                </button>
                            </div>
                        </div>
                    ))}

                    <p className={styles.limit}>
                        Maximum {MAX_TRAVELLERS} travellers. Each infant needs
                        an adult.
                    </p>

                    <span className={styles.groupLabel}>Travel class</span>
                    <div
                        className={styles.cabins}
                        role="radiogroup"
                        aria-label="Travel class"
                    >
                        {CABIN_CLASSES.map((cabin) => (
                            <button
                                key={cabin}
                                type="button"
                                role="radio"
                                aria-checked={value.cabin === cabin}
                                className={`${styles.cabin} ${value.cabin === cabin ? styles.cabinActive : ""}`}
                                onClick={() => onChange({ ...value, cabin })}
                            >
                                {cabin}
                            </button>
                        ))}
                    </div>

                    <Button
                        type="button"
                        size="small"
                        variant="primary"
                        fullWidth
                        onClick={handleDone}
                    >
                        Done
                    </Button>
                </div>
            )}
        </div>
    );
};

export default PassengerSelector;