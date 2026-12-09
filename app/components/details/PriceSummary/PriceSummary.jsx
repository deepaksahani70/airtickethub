import Link from "next/link";
import { formatINR } from "../../../../lib/utils/formatCurrency";
import styles from "./PriceSummary.module.css";

/*
  Sticky price box, same for flights / trains / hotels.
    title      "Fare Summary"
    top        node shown above the rows (dates, route, ...)
    rows       [{ label, value (number), note? }]
    total      { label: "Total", value }
    cta        { label, href }   (Link)  or  { label, onClick }
    footnote   small text under the button
*/
const PriceSummary = ({ title = "Price Summary", top, rows, total, cta, footnote, children }) => (
    <div className={styles.box}>
        <h2 className={styles.title}>{title}</h2>
        {top && <div className={styles.top}>{top}</div>}
        {children}

        <dl className={styles.rows}>
            {rows.map((row) => (
                <div key={row.label} className={styles.row}>
                    <dt>{row.label}</dt>
                    <dd>{row.note && !row.value ? row.note : formatINR(row.value)}</dd>
                </div>
            ))}
        </dl>

        <div className={styles.total}>
            <span>{total.label ?? "Total"}</span>
            <strong>{formatINR(total.value)}</strong>
        </div>

        {cta &&
            (cta.href ? (
                <Link href={cta.href} className={`btn btn-orange ${styles.cta}`}>
                    {cta.label}
                </Link>
            ) : (
                <button type="button" className={`btn btn-orange ${styles.cta}`} onClick={cta.onClick}>
                    {cta.label}
                </button>
            ))}

        {footnote && <p className={styles.footnote}>{footnote}</p>}
    </div>
);

export default PriceSummary;
