"use client";

import { useEffect, useRef, useState } from "react";
import { RiCheckLine, RiFileCopyLine, RiPriceTag3Line } from "react-icons/ri";
import { offers } from "../../../../lib/constants/flightData";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import styles from "./FlightOffers.module.css";

const FlightOffers = () => {
    const [copied, setCopied] = useState(null);
    const timer = useRef(null);
    useEffect(() => () => clearTimeout(timer.current), []);
    const copyCode = async (code) => {
        try {
            await navigator.clipboard.writeText(code);
        } catch {
            // clipboard can be blocked - the code stays visible so it can be typed
        }
        setCopied(code);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(null), 2000);
    };

    return (
        <section className="section" aria-label="Flight offers">
            <div className="container">
                <SectionHeading
                    title="Flight Offers"
                    subtitle="Use a coupon code at checkout to save on your booking"
                    action={{ href: "/offers", label: "All offers" }}
                />

                <ul className={styles.grid}>
                    {offers.map((offer) => (
                        <li key={offer.id} className={`${styles.card} ${styles[offer.tone]}`}>
                            <span className={styles.icon}>
                                <RiPriceTag3Line />
                            </span>
                            <div className={styles.info}>
                                <h3 className={styles.title}>{offer.title}</h3>
                                <p className={styles.text}>{offer.text}</p>
                                <span className={styles.terms}>{offer.terms}</span>
                            </div>

                            <div className={styles.coupon}>
                                <span className={styles.code}>{offer.code}</span>
                                <button
                                    type="button"
                                    className={styles.copy}
                                    onClick={() => copyCode(offer.code)}
                                    aria-label={`Copy coupon code ${offer.code}`}
                                >
                                    {copied === offer.code ? <RiCheckLine /> : <RiFileCopyLine />}
                                    {copied === offer.code ? "Copied" : "Copy"}
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>

                <p className={styles.live} role="status" aria-live="polite">
                    {copied ? `Coupon code ${copied} copied` : ""}
                </p>
            </div>
        </section>
    );
};

export default FlightOffers;