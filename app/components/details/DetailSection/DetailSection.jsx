import styles from "./DetailSection.module.css";

// White card with a title. icon = react-icons component (optional), action = small node on the right
const DetailSection = ({ title, icon: Icon, action, children, id }) => (
    <section className={styles.card} id={id}>
        {(title || action) && (
            <header className={styles.head}>
                {title && (
                    <h2 className={styles.title}>
                        {Icon && <Icon size={20} aria-hidden="true" />}
                        {title}
                    </h2>
                )}
                {action}
            </header>
        )}
        {children}
    </section>
);

export default DetailSection;
