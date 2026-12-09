import styles from "./VerticalTimeline.module.css";

/*
  Vertical route timeline (flight segments, train stops).
  items = [{ time, subTime?, title, text?, meta?, tone?: "end" | "layover" }]
    tone "layover" = grey dashed row between two flight legs
*/
const VerticalTimeline = ({ items }) => (
    <ol className={styles.list}>
        {items.map((item, index) => (
            <li key={`${item.title}-${index}`} className={`${styles.item} ${item.tone ? styles[item.tone] : ""}`}>
                <div className={styles.time}>
                    <strong>{item.time}</strong>
                    {item.subTime && <small>{item.subTime}</small>}
                </div>
                <span className={styles.dot} aria-hidden="true" />
                <div className={styles.body}>
                    <strong className={styles.title}>{item.title}</strong>
                    {item.text && <span className={styles.text}>{item.text}</span>}
                    {item.meta && <span className={styles.meta}>{item.meta}</span>}
                </div>
            </li>
        ))}
    </ol>
);

export default VerticalTimeline;
