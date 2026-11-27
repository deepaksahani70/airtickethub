"use client";

import { useImperativeHandle, useMemo, useRef, useState } from "react";
import { RiHotelLine, RiMapPinLine } from "react-icons/ri";
import destinations from "../../../../lib/constants/hotelDestinations.json";
import box from "./HotelField.module.css";
import styles from "../Locationsearch/Locationsearch.module.css";

const MAX_RESULTS = 8;

const rank = (item, q) => {
    const name = item.name.toLowerCase();
    const city = item.city.toLowerCase();
    const subtitle = item.subtitle.toLowerCase();

    if (name.startsWith(q)) return 0;
    if (city.startsWith(q)) return 1;
    if (name.includes(q) || city.includes(q)) return 2;
    if (subtitle.includes(q)) return 3;
    return -1;
};

const searchDestinations = (query) => {
    const q = query.trim().toLowerCase();

    if (!q) {
        return destinations.filter((item) => item.popular).slice(0, MAX_RESULTS);
    }

    return destinations
        .map((item) => ({ item, score: rank(item, q) }))
        .filter((entry) => entry.score >= 0)
        .sort((a, b) => a.score - b.score)
        .slice(0, MAX_RESULTS)
        .map((entry) => entry.item);
};

const HotelLocationSearch = ({
    ref,
    id,
    label,
    labelIcon,
    icon,
    value,
    onSelect,
    placeholder = "Search city, area or hotel",
}) => {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef(null);

    useImperativeHandle(ref, () => ({ focus: () => inputRef.current?.focus() }), []);

    const results = useMemo(() => searchDestinations(query), [query]);
    const listId = `${id}-list`;

    const closeList = () => {
        setOpen(false);
        setQuery("");
    };

    const select = (item) => {
        closeList();
        onSelect(item);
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
                        value={open ? query : (value?.name ?? "")}
                        placeholder={open && value ? value.name : placeholder}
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
                        {query.trim() ? "Search results" : "Popular destinations"}
                    </li>

                    {results.length === 0 && (
                        <li className={styles.empty} role="presentation">
                            No match found. Try a city or hotel name.
                        </li>
                    )}

                    {results.map((item, index) => (
                        <li
                            key={item.id}
                            id={`${id}-opt-${index}`}
                            role="option"
                            aria-selected={index === activeIndex}
                            className={`${styles.option} ${index === activeIndex ? styles.optionActive : ""}`}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => select(item)}
                        >
                            <span className={styles.optionIcon}>
                                {item.type === "hotel" ? <RiHotelLine /> : <RiMapPinLine />}
                            </span>
                            <span className={styles.optionText}>
                                <span className={styles.optionCity}>{item.name}</span>
                                <span className={styles.optionAirport}>{item.subtitle}</span>
                            </span>
                            <span className={styles.code}>
                                {item.type === "hotel" ? "Hotel" : `${item.hotels} stays`}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default HotelLocationSearch;