import Link from "next/link";
import styles from "./LegalContent.module.css";

// Text pages (Privacy Policy, Terms). `page` = { title, intro, sections } from lib/constants/legalContent.js
const LegalContent = ({ page, updated }) => (
    <div className={`container ${styles.layout}`}>
        <nav className={styles.toc} aria-label="On this page">
            <strong>On this page</strong>
            <ol>
                {page.sections.map((section) => (
                    <li key={section.id}>
                        <Link href={`#${section.id}`}>{section.title}</Link>
                    </li>
                ))}
            </ol>
        </nav>

        <article className={styles.article}>
            <p className={styles.updated}>Last updated: {updated}</p>
            <p className={styles.intro}>{page.intro}</p>

            {page.sections.map((section, index) => (
                <section key={section.id} id={section.id} className={styles.section}>
                    <h2>
                        {index + 1}. {section.title}
                    </h2>
                    {section.paragraphs?.map((text) => (
                        <p key={text}>{text}</p>
                    ))}
                    {section.list && (
                        <ul>
                            {section.list.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    )}
                </section>
            ))}
        </article>
    </div>
);

export default LegalContent;
