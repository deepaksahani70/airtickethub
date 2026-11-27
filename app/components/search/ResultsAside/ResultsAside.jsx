import Link from "next/link";
import {
    RiCheckLine,
    RiCustomerService2Line,
    RiFlashlightLine,
    RiPriceTag3Line,
    RiShieldCheckLine,
    RiSecurePaymentLine,
    RiRefund2Line,
    RiTrainLine,
    RiHotelLine,
    RiPlaneLine,
    RiMapPin2Line,
    RiThumbUpLine,
} from "react-icons/ri";
import styles from "./ResultsAside.module.css";

// string (from lib/constants/resultsAside.js) -> icon component
const ICONS = {
    shield: RiShieldCheckLine,
    price: RiPriceTag3Line,
    support: RiCustomerService2Line,
    flash: RiFlashlightLine,
    payment: RiSecurePaymentLine,
    refund: RiRefund2Line,
    train: RiTrainLine,
    hotel: RiHotelLine,
    plane: RiPlaneLine,
    map: RiMapPin2Line,
    like: RiThumbUpLine,
};

const Icon = ({ name, size = 20 }) => {
    const Component = ICONS[name] ?? RiCheckLine;
    return <Component size={size} />;
};

// blocks = [{ type: "guarantee" | "promo" | "benefits" | "checklist", ... }]  (data lives in resultsAside.js)
const ResultsAside = ({ blocks }) => (
    <aside className={styles.aside} aria-label="Offers and benefits">
        {blocks.map((block, index) => {
            if (block.type === "guarantee") {
                return (
                    <section key={index} className={`${styles.card} ${styles.guarantee}`}>
                        <span className={styles.badge}>
                            <Icon name={block.icon ?? "shield"} size={24} />
                        </span>
                        <h3 className={styles.title}>{block.title}</h3>
                        <p className={styles.text}>{block.text}</p>
                    </section>
                );
            }

            if (block.type === "promo") {
                return (
                    <section
                        key={index}
                        className={`${styles.card} ${styles.promo} ${styles[block.tone] ?? styles.blue}`}
                        style={block.image ? { "--promo-image": `url(${block.image})` } : undefined}
                    >
                        <h3 className={styles.promoTitle}>{block.title}</h3>
                        <p className={styles.promoText}>{block.text}</p>
                        {block.cta && (
                            <Link href={block.cta.href} className={styles.promoLink}>
                                {block.cta.label}
                            </Link>
                        )}
                    </section>
                );
            }

            if (block.type === "benefits") {
                return (
                    <section key={index} className={styles.card}>
                        <h3 className={styles.title}>{block.title}</h3>
                        <ul className={styles.benefits}>
                            {block.items.map((item) => (
                                <li key={item.title} className={styles.benefit}>
                                    <span className={styles.benefitIcon}>
                                        <Icon name={item.icon} size={18} />
                                    </span>
                                    <span>
                                        <strong>{item.title}</strong>
                                        {item.text && <small>{item.text}</small>}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>
                );
            }

            // checklist
            return (
                <section key={index} className={styles.card}>
                    <h3 className={styles.title}>{block.title}</h3>
                    <ul className={styles.checklist}>
                        {block.items.map((item) => (
                            <li key={item}>
                                <RiCheckLine size={16} />
                                {item}
                            </li>
                        ))}
                    </ul>
                </section>
            );
        })}
    </aside>
);

export default ResultsAside;
