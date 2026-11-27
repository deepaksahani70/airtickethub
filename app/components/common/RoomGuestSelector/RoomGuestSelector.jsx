"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { RiAddLine, RiArrowDownSLine, RiSubtractLine } from "react-icons/ri";
import Button from "../Button/Button";
import box from "../../search/Hotels/HotelField.module.css";
import styles from "../PassengerSelector/Passengerselector.module.css";

export const DEFAULT_GUESTS = { rooms: 1, adults: 2, children: 0 };

const MAX_ROOMS = 5;
const MAX_ADULTS_PER_ROOM = 4;
const MAX_CHILDREN_PER_ROOM = 2;

const plural = (count, word) => `${count} ${word}${count > 1 ? "s" : ""}`;

const RoomGuestSelector = ({ ref, label, labelIcon, icon, value, onChange, onDone }) => {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    useImperativeHandle(ref, () => ({
        open: () => setOpen(true),
        close: () => setOpen(false),
    }));

    useEffect(() => {
        if (!open) return;

        const handlePointerDown = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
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

    // every room needs at least one adult; limits grow with the room count
    const rows = [
        { key: "rooms", title: "Rooms", hint: `Up to ${MAX_ROOMS} rooms`, min: 1, max: MAX_ROOMS },
        { key: "adults", title: "Adults", hint: "12+ years", min: value.rooms, max: value.rooms * MAX_ADULTS_PER_ROOM },
        { key: "children", title: "Children", hint: "0 - 12 years", min: 0, max: value.rooms * MAX_CHILDREN_PER_ROOM },
    ];

    const change = (key, delta) => {
        const next = { ...value, [key]: value[key] + delta };

        if (key === "rooms") {
            next.adults = Math.min(Math.max(next.adults, next.rooms), next.rooms * MAX_ADULTS_PER_ROOM);
            next.children = Math.min(next.children, next.rooms * MAX_CHILDREN_PER_ROOM);
        }
        onChange(next);
    };

    const handleDone = () => {
        setOpen(false);
        onDone?.();
    };

    const totalGuests = value.adults + value.children;

    return (
        <div className={box.wrapper} ref={wrapperRef}>
            <button
                type="button"
                className={`${box.field} ${open ? box.fieldOpen : ""}`}
                onClick={() => setOpen(!open)}
                aria-haspopup="dialog"
                aria-expanded={open}
            >
                <span className={box.label}>
                    <span className={box.labelIcon}>{labelIcon}</span>
                    {label}
                </span>
                <span className={box.value}>
                    <span className={box.valueIcon}>{icon}</span>
                    <span className={box.text}>
                        {plural(value.rooms, "Room")}, {plural(totalGuests, "Guest")}
                    </span>
                </span>
                <RiArrowDownSLine className={`${box.chevron} ${open ? box.chevronOpen : ""}`} />
            </button>

            {open && (
                <div className={styles.popover} role="dialog" aria-label="Select rooms and guests">
                    {rows.map((row) => (
                        <div key={row.key} className={styles.row}>
                            <div className={styles.rowText}>
                                <span className={styles.rowTitle}>{row.title}</span>
                                <span className={styles.rowHint}>{row.hint}</span>
                            </div>

                            <div className={styles.counter}>
                                <button
                                    type="button"
                                    className={styles.counterButton}
                                    aria-label={`Decrease ${row.title}`}
                                    disabled={value[row.key] <= row.min}
                                    onClick={() => change(row.key, -1)}
                                >
                                    <RiSubtractLine />
                                </button>
                                <span className={styles.count} aria-live="polite">
                                    {value[row.key]}
                                </span>
                                <button
                                    type="button"
                                    className={styles.counterButton}
                                    aria-label={`Increase ${row.title}`}
                                    disabled={value[row.key] >= row.max}
                                    onClick={() => change(row.key, 1)}
                                >
                                    <RiAddLine />
                                </button>
                            </div>
                        </div>
                    ))}

                    <p className={styles.limit}>
                        Each room needs at least one adult. Up to {MAX_ADULTS_PER_ROOM} adults and{" "}
                        {MAX_CHILDREN_PER_ROOM} children per room.
                    </p>

                    <Button type="button" size="small" variant="primary" fullWidth onClick={handleDone}>
                        Done
                    </Button>
                </div>
            )}
        </div>
    );
};

export default RoomGuestSelector;