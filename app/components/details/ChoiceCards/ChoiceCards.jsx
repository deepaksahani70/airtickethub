"use client";

import { formatINR } from "../../../../lib/utils/formatCurrency";
import styles from "./ChoiceCards.module.css";

/*
  Radio-style cards: room types, train classes. Keyboard + screen reader friendly (real radio inputs).
    options  [{ id, title, subtitle?, lines?: string[], price?, priceNote?, status?, statusTone?: "good" | "warn", disabled? }]
    value    selected id
    onChange(id)
    name     radio group name
*/
const ChoiceCards = ({ options, value, onChange, name }) => (
    <div className={styles.group} role="radiogroup">
        {options.map((option) => {
            const checked = option.id === value;
            return (
                <label key={option.id} className={`${styles.card} ${checked ? styles.checked : ""} ${option.disabled ? styles.disabled : ""}`}>
                    <input
                        type="radio"
                        className={styles.input}
                        name={name}
                        value={option.id}
                        checked={checked}
                        disabled={option.disabled}
                        onChange={() => onChange(option.id)}
                    />
                    <span className={styles.radio} aria-hidden="true" />

                    <span className={styles.info}>
                        <strong className={styles.title}>{option.title}</strong>
                        {option.subtitle && <span className={styles.subtitle}>{option.subtitle}</span>}
                        {option.lines && (
                            <span className={styles.lines}>
                                {option.lines.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </span>
                        )}
                    </span>

                    <span className={styles.side}>
                        {option.status && <span className={`${styles.status} ${styles[option.statusTone] ?? ""}`}>{option.status}</span>}
                        {option.price != null && <strong className={styles.price}>{formatINR(option.price)}</strong>}
                        {option.priceNote && <small className={styles.note}>{option.priceNote}</small>}
                    </span>
                </label>
            );
        })}
    </div>
);

export default ChoiceCards;
