
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import Accordion from "../Accordion/Accordion";
import styles from "./FaqSection.module.css";

const FaqSection = ({
    title = "Frequently Asked Questions",
    subtitle = "Find answers to common questions.",
    help = {
        href: "/contact",
        label: "Still have questions? Contact us",
    },
}) => {
    const items = [
        {
            question: "What services do you offer?",
            answer: "We offer a range of services designed to meet your needs, including consultation, development, and ongoing support.",
        },
        {
            question: "How can I get started?",
            answer: "Getting started is easy. Contact our team to discuss your requirements, and we will guide you through the next steps.",
        },
        {
            question: "How much do your services cost?",
            answer: "Pricing depends on your specific requirements and project scope. Contact us for a personalized quote.",
        },
        {
            question: "How can I contact customer support?",
            answer: "You can reach our support team through the contact page, and we will be happy to assist you.",
        },
    ];

    return (
        <section className={styles.section} aria-labelledby="faq-title">
            <div className={`container ${styles.layout}`}>
                <div className={styles.intro}>
                    <h2 id="faq-title" className={styles.title}>
                        {title}
                    </h2>
                    {subtitle && (
                        <p className={styles.subtitle}>{subtitle}</p>
                    )}
                    {help && (
                        <Link href={help.href} className={styles.help}>
                            {help.label}
                            <RiArrowRightLine />
                        </Link>
                    )}
                </div>
                <Accordion
                    items={items.map((item) => ({
                        title: item.question,
                        content: <p>{item.answer}</p>,
                    }))}
                />
            </div>
        </section>
    );
};

export default FaqSection;