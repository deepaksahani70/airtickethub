import styles from "./DetailLayout.module.css";

// Details page grid: content on the left, sticky price box (aside) on the right
const DetailLayout = ({ children, aside }) => (
    <section className={`container ${styles.layout}`}>
        <div className={styles.main}>{children}</div>
        {aside && <div className={styles.aside}>{aside}</div>}
    </section>
);

export default DetailLayout;
