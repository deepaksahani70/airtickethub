import styles from "./InfoGrid.module.css";

// items = [{ icon: Component, label, value }]  (small tiles: baggage, meal, runs on ...)
const InfoGrid = ({ items }) => (
    <ul className={styles.grid}>
        {items.map((item) => {
            const Icon = item.icon;
            return (
                <li key={item.label} className={styles.tile}>
                    {Icon && (
                        <span className={styles.icon}>
                            <Icon size={20} aria-hidden="true" />
                        </span>
                    )}
                    <span>
                        <small className={styles.label}>{item.label}</small>
                        <strong className={styles.value}>{item.value}</strong>
                    </span>
                </li>
            );
        })}
    </ul>
);

export default InfoGrid;
