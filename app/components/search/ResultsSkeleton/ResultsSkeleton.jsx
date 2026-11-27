import styles from "./ResultsSkeleton.module.css";

// Used by loading.jsx while the server fetches results. variant: "row" (flights) | "card" (hotels/trains)
const ResultsSkeleton = ({ count = 5, variant = "card" }) => (
    <div className={`container ${styles.layout}`} aria-busy="true" aria-label="Loading results">
        <div className={`${styles.filters}`}>
            <span className={styles.line} style={{ width: "40%" }} />
            {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className={styles.line} />
            ))}
        </div>
        <div className={styles.list}>
            {Array.from({ length: count }, (_, i) => (
                <div key={i} className={`${styles.item} ${variant === "row" ? styles.row : styles.card}`} />
            ))}
        </div>
    </div>
);

export default ResultsSkeleton;
