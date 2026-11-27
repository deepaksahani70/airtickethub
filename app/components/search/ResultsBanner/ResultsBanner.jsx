import Link from "next/link";
import { RiArrowLeftLine } from "react-icons/ri";
import styles from "./ResultsBanner.module.css";

/*
  Top banner of every result page.
    back      { href, label }     -> "Back to Search" link (optional)
    title     main heading line (e.g. "Delhi → Mumbai")
    badge     small pill next to the title (e.g. "One Way")
    meta      array of short strings shown under the title
    image     banner image path (optional, else the blue gradient)
    children  anything shown overlapping the banner (search form / date strip)
    slotStyle "card" = wrap children in a white card (date strip) | "plain" = no wrapper (forms that have their own card)
*/
const ResultsBanner = ({ back, title, badge, meta = [], image, children, overlap = 56, slotStyle = "card" }) => (
    <section className={styles.banner} style={{ "--overlap": `${overlap}px` }}>
        {image && <div className={styles.image} style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />}
        <div className={styles.shade} aria-hidden="true" />

        <div className={`container ${styles.inner}`}>
            {back && (
                <Link href={back.href} className={styles.back}>
                    <RiArrowLeftLine size={16} />
                    {back.label}
                </Link>
            )}

            {title && (
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>{title}</h1>
                    {badge && <span className={styles.badge}>{badge}</span>}
                </div>
            )}

            {meta.length > 0 && (
                <ul className={styles.meta}>
                    {meta.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            )}
        </div>

        {children && (
            <div className={`container ${styles.slot}`}>
                <div className={slotStyle === "card" ? styles.slotCard : undefined}>{children}</div>
            </div>
        )}
    </section>
);

export default ResultsBanner;
