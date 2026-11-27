import Link from "next/link";
import styles from "./Categories.module.css";

// const ICONS = {
//     top: RiMapPinLine,
//     luxury: RiVipCrownLine,
//     budget: RiWalletLine,
//     homestay: RiHome4Line,
//     resort: RiPlantLine,
//     apartment: RiBuilding2Line,
//     guesthouse: RiHomeHeartLine,
// };

const Categories = ({ categories }) => {
    return (
        <section className="section" aria-label="Browse by stay type">
            <div className="container">
                <ul className={styles.list}>
                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <li key={category.id} className={styles.cell}>
                                <Link href={category.href} className={styles.item}>
                                    <span className={`${styles.icon} ${styles[category.tone]}`}>
                                        <Icon />
                                    </span>
                                    <span className={styles.label}>{category.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default Categories;