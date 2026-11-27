"use client";

import { RiArrowDownSLine } from "react-icons/ri";
import styles from "./SortDropdown.module.css";

// options = [{ value, label }]
const SortDropdown = ({ options, value, onChange, label = "Sort by:" }) => (
    <label className={styles.wrap}>
        <span className={styles.label}>{label}</span>
        <span className={styles.selectBox}>
            <select className={styles.select} value={value} onChange={(event) => onChange(event.target.value)}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <RiArrowDownSLine size={18} className={styles.arrow} />
        </span>
    </label>
);

export default SortDropdown;
