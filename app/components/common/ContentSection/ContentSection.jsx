import styles from "./ContentSection.module.css";


export const Callout = ({ children }) => <div className={styles.callout}>{children}</div>;

const ContentSection = ({ id, title, intro, highlights = [], aside, children }) => {

    return (
        <section className={styles.section} aria-labelledby={id}>
            <div className="container">
                <header className={styles.head}>
                    <h2 id={id} className={styles.title}>
                        {title}
                    </h2>
                    {intro && <p className={styles.intro}>{intro}</p>}
                </header>

                {highlights.length > 0 && (
                    <ul className={styles.highlights}>
                        {highlights.map((item) => (
                            <li key={item.id} className={styles.tile}>
                                <span className={styles.tileIcon}>{item.icon}</span>
                                <div>
                                    <h3 className={styles.tileTitle}>{item.title}</h3>
                                    <p className={styles.tileText}>{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                <div className={`${styles.layout} ${aside ? styles.withAside : ""}`}>
                    <div className={styles.body}>{children}</div>
                    {aside && <aside className={styles.aside}>{aside}</aside>}
                </div>
            </div>
        </section>
    );
};

export default ContentSection;