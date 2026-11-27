"use client";

import { formatINR } from "../../../../lib/utils/formatCurrency";
import PriceRangeSlider from "../../common/PriceRangeSlider/PriceRangeSlider";
import styles from "./FilterSidebar.module.css";

// Renders any filter config (see lib/utils/filterEngine.js)
//   groups  -> resolved groups
//   values  -> { [groupId]: array | [min,max] | null }
//   stats   -> { [groupId]: { [optionValue]: { count, minPrice } } }
//   bounds  -> { [groupId]: { min, max, step } }
const FilterSidebar = ({ groups, values, stats, bounds, onToggle, onRange, onClear, activeCount, bare = false }) => (
    <div className={bare ? styles.bare : styles.card}>
        {!bare && (
            <div className={styles.head}>
                <h2 className={styles.title}>Filters</h2>
                {activeCount > 0 && (
                    <button type="button" className={styles.clear} onClick={onClear}>
                        Clear All
                    </button>
                )}
            </div>
        )}

        {groups.map((group) => {
            if (group.type === "range") {
                const limit = bounds[group.id];
                if (!limit) return null;
                return (
                    <section key={group.id} className={styles.group}>
                        <h3 className={styles.groupTitle}>{group.title}</h3>
                        <PriceRangeSlider
                            min={limit.min}
                            max={limit.max}
                            step={limit.step}
                            value={values[group.id]}
                            onChange={(next) => onRange(group.id, next, limit)}
                            format={group.format ?? formatINR}
                            label={group.title}
                        />
                    </section>
                );
            }

            if (group.options.length === 0) return null;
            const selected = values[group.id] ?? [];

            return (
                <section key={group.id} className={styles.group}>
                    <h3 className={styles.groupTitle}>{group.title}</h3>
                    <ul className={styles.list}>
                        {group.options.map((option) => {
                            const stat = stats[group.id]?.[option.value];
                            const checked = selected.includes(option.value);
                            const disabled = !checked && stat && stat.count === 0;
                            const meta =
                                group.meta === "minPrice"
                                    ? stat?.minPrice != null
                                        ? formatINR(stat.minPrice)
                                        : ""
                                    : group.meta === "count"
                                        ? stat?.count
                                        : "";

                            return (
                                <li key={option.value}>
                                    <label className={`${styles.option} ${disabled ? styles.disabled : ""}`}>
                                        <input
                                            type="checkbox"
                                            className={styles.checkbox}
                                            checked={checked}
                                            disabled={disabled}
                                            onChange={() => onToggle(group.id, option.value)}
                                        />
                                        <span className={styles.optionLabel}>{option.label}</span>
                                        {meta !== "" && meta != null && <span className={styles.meta}>{meta}</span>}
                                    </label>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            );
        })}

        {bare && activeCount > 0 && (
            <button type="button" className={styles.clearBare} onClick={onClear}>
                Clear All Filters
            </button>
        )}
    </div>
);

export default FilterSidebar;
