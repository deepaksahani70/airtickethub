import { RiCalendarCheckLine, RiPriceTag3Line, RiShieldCheckLine } from "react-icons/ri";
import { flightContent, flightFaqs } from "../../../../lib/constants/flightContent";
import ContentSection, { Callout } from "../../common/ContentSection/ContentSection";
import FaqSection from "../../common/FaqSection/FaqSection";
import styles from "./FlightContent.module.css";

const HIGHLIGHT_ICONS = {
    compare: <RiPriceTag3Line />,
    dates: <RiCalendarCheckLine />,
    secure: <RiShieldCheckLine />,
};

const FlightContent = () => {
    const { title, intro, highlights, steps, cabins } = flightContent;

    const cabinCard = (
        <div className={styles.card}>
            <h3 className={styles.cardTitle}>Travel classes at a glance</h3>
            <dl className={styles.list}>
                {cabins.map((cabin) => (
                    <div key={cabin.name} className={styles.row}>
                        <dt>{cabin.name}</dt>
                        <dd>{cabin.text}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );

    return (
        <>
            <ContentSection
                id="flight-content-title"
                title={title}
                intro={intro}
                highlights={highlights.map((item) => ({ ...item, icon: HIGHLIGHT_ICONS[item.id] }))}
                aside={cabinCard}
            >
                <h3>How to book a flight</h3>
                <ol>
                    {steps.map((step) => (
                        <li key={step}>{step}</li>
                    ))}
                </ol>

                <h3>Tips for finding a better fare</h3>
                <ul>
                    <li>Compare nearby dates, as fares can change from one day to the next.</li>
                    <li>Book early for busy routes, holidays and festival weeks.</li>
                    <li>Check the baggage allowance and fare rules before you pay.</li>
                    <li>Enter passenger names exactly as they appear on the travel ID.</li>
                </ul>

                <Callout>
                    Fares, baggage and refund rules are set by the airline. Always review the
                    details shown for your flight before you complete the payment.
                </Callout>
            </ContentSection>

            <FaqSection
                title="Flight Booking FAQs"
                subtitle="Quick answers to the questions travellers ask most before booking a flight."
                items={flightFaqs}
                help={{ href: "/help", label: "Visit the Help Center" }}
            />
        </>
    );
};

export default FlightContent;