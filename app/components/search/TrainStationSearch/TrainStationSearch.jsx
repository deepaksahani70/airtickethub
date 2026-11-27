"use client";

import { useImperativeHandle, useMemo, useRef, useState } from "react";
import { RiTrainLine } from "react-icons/ri";
import stations from "../../../../lib/constants/trainStations.json";
import box from "../Hotels/HotelField.module.css";
import styles from "../Locationsearch/Locationsearch.module.css";

const MAX_RESULTS = 8;

// lower score = better match, -1 = no match
const rank = (station, q) => {
    const code = station.code.toLowerCase();
    const name = station.name.toLowerCase();
    const city = station.city.toLowerCase();

    if (code === q) return 0;
    if (name.startsWith(q) || city.startsWith(q)) return 1;
    if (code.startsWith(q)) return 2;
    if (name.includes(q) || city.includes(q)) return 3;
    if (station.state.toLowerCase().startsWith(q)) return 4;
    return -1;
};

const searchStations = (query, excludeCode) => {
    const q = query.trim().toLowerCase();
    const list = stations.filter((station) => station.code !== excludeCode);

    if (!q) return list.filter((station) => station.popular).slice(0, MAX_RESULTS);

    return list
        .map((station) => ({ station, score: rank(station, q) }))
        .filter((entry) => entry.score >= 0)
        .sort((a, b) => a.score - b.score)
        .slice(0, MAX_RESULTS)
        .map((entry) => entry.station);
};

const TrainStationSearch = ({
    ref,
    id,
    label,
    labelIcon,
    icon,
    value,
    onSelect,
    excludeCode,
    placeholder = "Enter station name or code",
}) => {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({ focus: () => inputRef.current?.focus() }), []);

    const results = useMemo(() => searchStations(query, excludeCode), [query, excludeCode]);
    const listId = `${id}-list`;
    const displayText = value ? `${value.name} (${value.code})` : "";

    const closeList = () => {
        setOpen(false);
        setQuery("");
    };

    const select = (station) => {
        closeList();
        onSelect(station);
    };

    const moveActive = (delta) => {
        if (!results.length) return;
        const next = (activeIndex + delta + results.length) % results.length;
        setActiveIndex(next);
        document.getElementById(`${id}-opt-${next}`)?.scrollIntoView({ block: "nearest" });
    };

    const handleKeyDown = (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (!open) setOpen(true);
            else moveActive(1);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            moveActive(-1);
        } else if (event.key === "Enter") {
            if (open && results[activeIndex]) {
                event.preventDefault();
                select(results[activeIndex]);
            }
        } else if (event.key === "Escape") {
            closeList();
            inputRef.current?.blur();
        }
    };

    return (
        <div className={box.wrapper}>
            <div
                className={`${box.field} ${open ? box.fieldOpen : ""}`}
                onClick={() => inputRef.current?.focus()}
            >
                <label htmlFor={id} className={box.label}>
                    <span className={box.labelIcon}>{labelIcon}</span>
                    {label}
                </label>

                <span className={box.value}>
                    <span className={box.valueIcon}>{icon}</span>
                    <input
                        id={id}
                        ref={inputRef}
                        type="text"
                        autoComplete="off"
                        role="combobox"
                        aria-expanded={open}
                        aria-controls={listId}
                        aria-autocomplete="list"
                        aria-activedescendant={
                            open && results[activeIndex] ? `${id}-opt-${activeIndex}` : undefined
                        }
                        className={`${box.text} ${box.input}`}
                        value={open ? query : displayText}
                        placeholder={open && value ? displayText : placeholder}
                        onFocus={(event) => {
                            setOpen(true);
                            setActiveIndex(0);
                            event.target.select();
                        }}
                        onChange={(event) => {
                            setQuery(event.target.value);
                            setActiveIndex(0);
                            setOpen(true);
                        }}
                        onKeyDown={handleKeyDown}
                        onBlur={closeList}
                    />
                </span>
            </div>

            {open && (
                <ul
                    id={listId}
                    role="listbox"
                    className={styles.dropdown}
                    onMouseDown={(event) => event.preventDefault()}
                >
                    <li className={styles.heading} role="presentation">
                        {query.trim() ? "Search results" : "Popular stations"}
                    </li>

                    {results.length === 0 && (
                        <li className={styles.empty} role="presentation">
                            No station found. Try a city name or station code.
                        </li>
                    )}

                    {results.map((station, index) => (
                        <li
                            key={station.code}
                            id={`${id}-opt-${index}`}
                            role="option"
                            aria-selected={index === activeIndex}
                            className={`${styles.option} ${index === activeIndex ? styles.optionActive : ""}`}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => select(station)}
                        >
                            <span className={styles.optionIcon}>
                                <RiTrainLine />
                            </span>
                            <span className={styles.optionText}>
                                <span className={styles.optionCity}>{station.name}</span>
                                <span className={styles.optionAirport}>
                                    {station.city}, {station.state}
                                </span>
                            </span>
                            <span className={styles.code}>{station.code}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TrainStationSearch;