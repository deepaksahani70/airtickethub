"use client";

import { Slider } from "radix-ui";
import styles from "./PriceRangeSlider.module.css";

// Two-thumb range slider (Radix). value = [low, high]
// format(number) -> label, e.g. formatINR
const PriceRangeSlider = ({ min, max, step = 1, value, onChange, format = String, label = "Price range" }) => {
    const current = value ?? [min, max];

    return (
        <div className={styles.wrap}>
            <Slider.Root
                className={styles.root}
                min={min}
                max={max}
                step={step}
                value={current}
                minStepsBetweenThumbs={1}
                onValueChange={onChange}
            >
                <Slider.Track className={styles.track}>
                    <Slider.Range className={styles.range} />
                </Slider.Track>
                <Slider.Thumb className={styles.thumb} aria-label={`${label} minimum`} />
                <Slider.Thumb className={styles.thumb} aria-label={`${label} maximum`} />
            </Slider.Root>

            <div className={styles.values}>
                <span>{format(current[0])}</span>
                <span>
                    {format(current[1])}
                    {current[1] >= max ? "+" : ""}
                </span>
            </div>
        </div>
    );
};

export default PriceRangeSlider;
