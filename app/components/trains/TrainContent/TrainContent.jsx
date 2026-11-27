import {
    RiCheckboxCircleLine,
    RiSearchLine,
    RiTicket2Line,
} from "react-icons/ri";
import { trainContent, trainFaqs } from "../../../../lib/constants/trainContent";
import ContentSection, { Callout } from "../../common/ContentSection/ContentSection";
import FaqSection from "../../common/FaqSection/FaqSection";
import styles from "./TrainContent.module.css";

const HIGHLIGHT_ICONS = {
    search: <RiSearchLine />,
    class: <RiTicket2Line />,
    check: <RiCheckboxCircleLine />,
};

const TrainContent = () => {
    const { title, intro, highlights, steps, classes } = trainContent;

    const classesCard = (
        <div className={styles.card}>
            <h3 className={styles.cardTitle}>Train classes at a glance</h3>
            <dl className={styles.classes}>
                {classes.map((item) => (
                    <div key={item.code} className={styles.classRow}>
                        <dt className={styles.code}>{item.code}</dt>
                        <dd className={styles.classText}>
                            <strong>{item.name}</strong>
                            <span>{item.text}</span>
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );

    return (
        <>
            <ContentSection
                id="train-content-title"
                title={title}
                intro={intro}
                highlights={highlights.map((item) => ({
                    ...item,
                    icon: HIGHLIGHT_ICONS[item.id],
                }))}
                aside={classesCard}
            >
                <h3>How to book a train ticket</h3>
                <ol>
                    {steps.map((step) => (
                        <li key={step}>{step}</li>
                    ))}
                </ol>

                <h3>Understanding your booking status</h3>
                <p>
                    <strong>CNF</strong> means your seat is confirmed. <strong>RAC</strong> means
                    reservation against cancellation: you can travel, and a full berth may be
                    allotted later. <strong>WL</strong> means waitlisted: the ticket is confirmed
                    only if enough confirmed tickets are cancelled before the chart is prepared.
                </p>

                <h3>Tips for a smoother journey</h3>
                <ul>
                    <li>Book early for busy routes and festival dates to get more choice.</li>
                    <li>Double-check the station, date and class before you pay.</li>
                    <li>Carry a valid photo ID while travelling.</li>
                    <li>Read the cancellation rules for your ticket before you book.</li>
                </ul>

                <Callout>
                    Fares, quotas and cancellation charges are set by the railway. Always check
                    the details shown for your train before you complete the payment.
                </Callout>
            </ContentSection>

            <FaqSection
                title="Train Booking FAQs"
                subtitle="Quick answers to the questions travellers ask most before booking a train ticket."
                items={trainFaqs}
                help={{ href: "/help", label: "Visit the Help Center" }}
            />
        </>
    );
};

export default TrainContent;