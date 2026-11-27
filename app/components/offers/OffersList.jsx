"use client";

import { useState } from "react";
import Link from "next/link";
import { RiCheckLine, RiFileCopyLine } from "react-icons/ri";
import EmptyState from "../common/EmptyState/EmptyState";
import styles from "./OffersList.module.css";

const TABS = [
    { id: "all", label: "All Offers" },
    { id: "flights", label: "Flights" },
    { id: "hotels", label: "Hotels" },
    { id: "trains", label: "Trains" },
];

const BOOK_LINK = { flights: "/flights", hotels: "/hotels", trains: "/trains" };

// Filter chips + offer cards + copy-code button. offers come from getOffers().
const OffersList = ({ offers }) => {
    const [tab, setTab] = useState("all");
    const [copied, setCopied] = useState("");

    const visible = tab === "all" ? offers : offers.filter((offer) => offer.category === tab);

    const copy = async (code) => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(code);
            setTimeout(() => setCopied(""), 1800);
        } catch {
            setCopied(""); // clipboard blocked - the code is still visible to copy by hand
        }
    };

    return (
        <section className={`container ${styles.wrap}`}>
            <div className={styles.tabs} role="tablist" aria-label="Offer category">
                {TABS.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={tab === item.id}
                        className={`${styles.tab} ${tab === item.id ? styles.on : ""}`}
                        onClick={() => setTab(item.id)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {visible.length === 0 ? (
                <EmptyState title="No offers right now" text="Please check back soon." />
            ) : (
                <ul className={styles.grid}>
                    {visible.map((offer) => (
                        <li key={offer.id} className={styles.card}>
                            <div className={styles.top}>
                                <span className={styles.category}>{offer.category}</span>
                                <strong className={styles.badge}>{offer.badge}</strong>
                            </div>

                            <h2 className={styles.title}>{offer.title}</h2>
                            <p className={styles.text}>{offer.description}</p>

                            <div className={styles.code}>
                                <span>
                                    Code: <strong>{offer.code}</strong>
                                </span>
                                <button type="button" onClick={() => copy(offer.code)} aria-label={`Copy code ${offer.code}`}>
                                    {copied === offer.code ? <RiCheckLine size={16} /> : <RiFileCopyLine size={16} />}
                                    {copied === offer.code ? "Copied" : "Copy"}
                                </button>
                            </div>

                            <div className={styles.foot}>
                                <small>
                                    {offer.condition} - Valid till {offer.validTill}
                                </small>
                                <Link href={BOOK_LINK[offer.category]} className="btn btn-primary">
                                    Book Now
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default OffersList;
