"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
import { trainClasses } from "../../../../lib/constants/trainClasses";
import box from "../../search/Hotels/HotelField.module.css";
import styles from "../../search/Locationsearch/Locationsearch.module.css";

const TrainClassSelect = ({ ref, id, label, labelIcon, icon, value, onChange, onDone }) => {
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

    const choose = (item) => {
        setOpen(false);
        onChange(item);
        onDone?.();
    };

    return (
        <div className={box.wrapper} ref={wrapperRef}>
            <button
                id={id}
                type="button"
                className={`${box.field} ${open ? box.fieldOpen : ""}`}
                onClick={() => setOpen(!open)}
                aria-haspopup="listbox"
                aria-expanded={open}
            >
                <span className={box.label}>
                    <span className={box.labelIcon}>{labelIcon}</span>
                    {label}
                </span>
                <span className={box.value}>
                    <span className={box.valueIcon}>{icon}</span>
                    <span className={box.text}>{value.name}</span>
                </span>
                <RiArrowDownSLine className={`${box.chevron} ${open ? box.chevronOpen : ""}`} />
            </button>

            {open && (
                <ul role="listbox" aria-label="Travel class" className={styles.dropdown}>
                    {trainClasses.map((item) => (
                        <li
                            key={item.id}
                            role="option"
                            aria-selected={item.id === value.id}
                            className={`${styles.option} ${item.id === value.id ? styles.optionActive : ""}`}
                            onClick={() => choose(item)}
                        >
                            <span className={styles.optionText}>
                                <span className={styles.optionCity}>{item.name}</span>
                            </span>
                            {item.code && <span className={styles.code}>{item.code}</span>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TrainClassSelect;