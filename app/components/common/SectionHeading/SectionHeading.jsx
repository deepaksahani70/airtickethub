import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import styles from "./SectionHeading.module.css";

const SectionHeading = ({ title, subtitle, action }) => {
    return (
        <div className={styles.heading}>
            <div>
                <h2 className={styles.title}>{title}</h2>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>

            {action && (
                <Link href={action.href} className={styles.action}>
                    {action.label}
                    <RiArrowRightLine />
                </Link>
            )}
        </div>
    );
};

export default SectionHeading;