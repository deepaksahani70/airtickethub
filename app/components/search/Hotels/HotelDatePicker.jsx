"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";
import { formatDay } from "../../../../lib/utils/dateHelpers";
import box from "./HotelField.module.css";
import calendar from "../Traveldatepicker/Traveldatepicker.module.css";

const HotelDatePicker = ({
    ref,
    id,
    label,
    labelIcon,
    icon,
    value,
    onChange,
    minDate,
    rangeStart,
    rangeEnd,
    placeholder = "Select date",
    align = "left",
}) => {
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

    const handleSelect = (date) => {
        if (!date) return;
        setOpen(false);
        onChange(date);
    };

    // highlight check-in -> check-out range inside the calendar
    const modifiers = {};
    if (rangeStart) modifiers.rangeStart = rangeStart;
    if (rangeEnd) modifiers.rangeEnd = rangeEnd;
    if (rangeStart && rangeEnd) {
        modifiers.inRange = { after: rangeStart, before: rangeEnd };
    }

    return (
        <div className={box.wrapper} ref={wrapperRef}>
            <button
                id={id}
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
                    <span className={`${box.text} ${value ? "" : box.placeholder}`}>
                        {value ? formatDay(value) : placeholder}
                    </span>
                </span>
            </button>

            {open && (
                <div
                    className={`${calendar.popover} ${align === "right" ? calendar.alignRight : ""}`}
                    role="dialog"
                    aria-label={`Select ${label} date`}
                >
                    <div className={calendar.calendar}>
                        <DayPicker
                            mode="single"
                            required
                            selected={value ?? undefined}
                            onSelect={handleSelect}
                            numberOfMonths={2}
                            defaultMonth={value ?? rangeStart ?? minDate ?? undefined}
                            disabled={minDate ? { before: minDate } : undefined}
                            modifiers={modifiers}
                            modifiersClassNames={{
                                rangeStart: calendar.rangeStart,
                                rangeEnd: calendar.rangeEnd,
                                inRange: calendar.inRange,
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default HotelDatePicker;