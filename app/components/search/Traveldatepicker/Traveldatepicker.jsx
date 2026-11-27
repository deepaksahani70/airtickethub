"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";
import { RiCalendarLine } from "react-icons/ri";
import {
    // LOW_FARE_LIMIT,
    formatDay,
    formatWeekday,
    // getDummyFare,
} from "@/lib/utils/dateHelpers";
import fieldStyles from "../SearchField.module.css";
import styles from "./Traveldatepicker.module.css";

// Calendar day with a dummy fare under the date (like easemytrip)
const FareDayButton = ({ day, modifiers, children, ...buttonProps }) => {
    const ref = useRef(null);

    // keep keyboard navigation working (same as DayPicker's default button)
    useEffect(() => {
        if (modifiers.focused) ref.current?.focus();
    }, [modifiers.focused]);

    const fare = getDummyFare(day.date);
    return (
        <button ref={ref} {...buttonProps}>
            <span className={styles.dayNum}>{children}</span>
            {!modifiers.disabled && (
                <span
                    className={`${styles.fare} ${fare < LOW_FARE_LIMIT ? styles.fareLow : ""}`}
                >
                    ₹{fare.toLocaleString("en-IN")}
                </span>
            )}
        </button>
    );
};

const TravelDatePicker = ({
    ref,
    id,
    label,
    value,
    onChange,
    minDate,
    rangeStart,
    rangeEnd,
    placeholder = "Select date",
    emptyHint = "",
    muted = false,
    hideLabel = false,
    align = "left",
    onOpen,
}) => {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    const openPicker = () => {
        setOpen(true);
        onOpen?.();
    };

    // Parent can call ref.current.open() to show the calendar
    useImperativeHandle(ref, () => ({
        open: openPicker,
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

    const handleSelect = (date) => {
        if (!date) return;
        setOpen(false);
        onChange(date);
    };

    // Highlight depart -> return range inside the calendar
    const modifiers = {};
    if (rangeStart) modifiers.rangeStart = rangeStart;
    if (rangeEnd) modifiers.rangeEnd = rangeEnd;
    if (rangeStart && rangeEnd) {
        modifiers.inRange = { after: rangeStart, before: rangeEnd };
    }

    return (
        <div className={fieldStyles.wrapper} ref={wrapperRef}>
            <span
                className={`${fieldStyles.label} ${hideLabel ? fieldStyles.srOnly : ""}`}
            >
                {label}
            </span>

            <button
                id={id}
                type="button"
                className={`${fieldStyles.field} ${open ? fieldStyles.fieldOpen : ""} ${muted ? fieldStyles.fieldMuted : ""}`}
                onClick={() => (open ? setOpen(false) : openPicker())}
                aria-haspopup="dialog"
                aria-expanded={open}
            >
                <span className={fieldStyles.icon}>
                    <RiCalendarLine />
                </span>
                <span className={fieldStyles.body}>
                    <span
                        className={`${fieldStyles.main} ${value ? "" : fieldStyles.placeholder}`}
                    >
                        {value ? formatDay(value) : placeholder}
                    </span>
                    {(value || emptyHint) && (
                        <span className={fieldStyles.sub}>
                            {value ? formatWeekday(value) : emptyHint}
                        </span>
                    )}
                </span>
            </button>

            {open && (
                <div
                    className={`${styles.popover} ${align === "right" ? styles.alignRight : ""}`}
                    role="dialog"
                    aria-label={`Select ${label} date`}
                >
                    <div className={styles.calendar}>
                        <DayPicker
                            mode="single"
                            required
                            selected={value ?? undefined}
                            onSelect={handleSelect}
                            numberOfMonths={2}
                            defaultMonth={
                                value ?? rangeStart ?? minDate ?? undefined
                            }
                            disabled={minDate ? { before: minDate } : undefined}
                            modifiers={modifiers}
                            modifiersClassNames={{
                                rangeStart: styles.rangeStart,
                                rangeEnd: styles.rangeEnd,
                                inRange: styles.inRange,
                            }}
                        // components={{ DayButton: FareDayButton }}
                        />
                    </div>
                    {/* <p className={styles.note}>
                        Fares shown are sample prices. Green = lower fare.
                    </p> */}
                </div>
            )}
        </div>
    );
};

export default TravelDatePicker;