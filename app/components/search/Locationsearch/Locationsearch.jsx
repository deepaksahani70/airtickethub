"use client";
import { useImperativeHandle, useMemo, useRef, useState } from "react";
import { RiMapPinLine } from "react-icons/ri";
import airports from "../../../../lib/constants/airports.json";
import fieldStyles from "../SearchField.module.css";
import styles from "./Locationsearch.module.css";


const MAX_RESULTS = 8;

// Lower score = better match. -1 = no match.
const rankAirport = (airport, q) => {
    const city = airport.city.toLowerCase();
    const code = airport.code.toLowerCase();
    const name = airport.name.toLowerCase();
    const country = airport.country.toLowerCase();

    if (code === q) return 0;
    if (city.startsWith(q)) return 1;
    if (code.startsWith(q)) return 2;
    if (name.startsWith(q) || country.startsWith(q)) return 3;
    if (city.includes(q) || name.includes(q)) return 4;
    return -1;
};

const searchAirports = (query, excludeCode) => {
    const q = query.trim().toLowerCase();
    const list = airports.filter((airport) => airport.code !== excludeCode);

    if (!q) {
        return list.filter((airport) => airport.popular).slice(0, MAX_RESULTS);
    }

    return list
        .map((airport) => ({ airport, score: rankAirport(airport, q) }))
        .filter((item) => item.score >= 0)
        .sort((a, b) => a.score - b.score)
        .slice(0, MAX_RESULTS)
        .map((item) => item.airport);
};

const LocationSearch = ({
    ref,
    id,
    label,
    icon,
    value,
    onSelect,
    excludeCode,
    placeholder = "Select city",
    hideLabel = false,
}) => {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef(null);

    // Parent can call ref.current.focus() to jump into this field
    useImperativeHandle(
        ref,
        () => ({ focus: () => inputRef.current?.focus() }),
        []
    );

    const results = useMemo(
        () => searchAirports(query, excludeCode),
        [query, excludeCode]
    );

    const listId = `${id}-list`;
    const displayText = value ? `${value.city} (${value.code})` : "";

    const closeList = () => {
        setOpen(false);
        setQuery("");
    };

    const selectAirport = (airport) => {
        closeList();
        onSelect(airport);
    };

    const moveActive = (delta) => {
        if (!results.length) return;
        const next = (activeIndex + delta + results.length) % results.length;
        setActiveIndex(next);
        document
            .getElementById(`${id}-opt-${next}`)
            ?.scrollIntoView({ block: "nearest" });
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
                selectAirport(results[activeIndex]);
            }
        } else if (event.key === "Escape") {
            closeList();
            inputRef.current?.blur();
        }
    };

    return (
        <div className={fieldStyles.wrapper}>
            <label
                htmlFor={id}
                className={`${fieldStyles.label} ${hideLabel ? fieldStyles.srOnly : ""}`}
            >
                {label}
            </label>

            <div
                className={`${fieldStyles.field} ${open ? fieldStyles.fieldOpen : ""}`}
                onClick={() => inputRef.current?.focus()}
            >
                <span className={fieldStyles.icon}>{icon}</span>

                <div className={fieldStyles.body}>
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
                            open && results[activeIndex]
                                ? `${id}-opt-${activeIndex}`
                                : undefined
                        }
                        className={`${fieldStyles.main} ${styles.input}`}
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
                    {!open && value && (
                        <span className={fieldStyles.sub}>{value.name}</span>
                    )}
                </div>
            </div>

            {open && (
                <ul
                    id={listId}
                    role="listbox"
                    className={styles.dropdown}
                    onMouseDown={(event) => event.preventDefault()}
                >
                    <li className={styles.heading} role="presentation">
                        {query.trim() ? "Search results" : "Popular cities"}
                    </li>

                    {results.length === 0 && (
                        <li className={styles.empty} role="presentation">
                            No airports found. Try a city name or airport code.
                        </li>
                    )}

                    {results.map((airport, index) => (
                        <li
                            key={airport.code}
                            id={`${id}-opt-${index}`}
                            role="option"
                            aria-selected={index === activeIndex}
                            className={`${styles.option} ${index === activeIndex ? styles.optionActive : ""}`}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => selectAirport(airport)}
                        >
                            <span className={styles.optionIcon}>
                                <RiMapPinLine />
                            </span>
                            <span className={styles.optionText}>
                                <span className={styles.optionCity}>
                                    {airport.city}, {airport.country}
                                </span>
                                <span className={styles.optionAirport}>
                                    {airport.name}
                                </span>
                            </span>
                            <span className={styles.code}>{airport.code}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default LocationSearch;