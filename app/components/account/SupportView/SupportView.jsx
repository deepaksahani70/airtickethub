"use client";

import { useState } from "react";
import { RiCustomerService2Line, RiMailLine, RiPhoneLine } from "react-icons/ri";
import Accordion from "../../common/Accordion/Accordion";
import { SUPPORT } from "../../../../lib/constants/accountSections";
import { submitSupportRequest } from "../../../../lib/services/accountService";
import styles from "./SupportView.module.css";

const ICONS = { phone: RiPhoneLine, mail: RiMailLine };

// Contact cards + FAQ + "raise a request" form. Texts live in lib/constants/accountSections.js
const SupportView = () => {
    const [values, setValues] = useState({ topic: SUPPORT.topics[0], bookingId: "", message: "" });
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    const [ticket, setTicket] = useState("");

    const submit = async (event) => {
        event.preventDefault();
        if (values.message.trim().length < 10) return setError("Please describe your issue (at least 10 characters)");
        setError("");
        setSending(true);
        const result = await submitSupportRequest(values);
        setSending(false);
        if (result.ok) {
            setTicket(result.ticketId);
            setValues({ topic: SUPPORT.topics[0], bookingId: "", message: "" });
        } else setError("Could not send your request. Please try again.");
    };

    return (
        <div className={styles.wrap}>
            <section className={styles.contacts}>
                {SUPPORT.contacts.map((item) => {
                    const Icon = ICONS[item.icon];
                    return (
                        <a key={item.title} href={item.href} className={styles.contact}>
                            <span>
                                <Icon size={24} aria-hidden="true" />
                            </span>
                            <strong>{item.title}</strong>
                            <small>{item.text}</small>
                        </a>
                    );
                })}
            </section>

            <section className={styles.card}>
                <h2>Frequently Asked Questions</h2>
                <Accordion items={SUPPORT.faqs.map((faq) => ({ title: faq.title, content: faq.content }))} defaultOpen={0} />
            </section>

            <section className={styles.card}>
                <h2>
                    <RiCustomerService2Line size={22} aria-hidden="true" /> Raise a Request
                </h2>

                {ticket ? (
                    <p className={styles.success} role="status">
                        Thank you! Your request <strong>{ticket}</strong> is received. We will reply within 24 hours.
                    </p>
                ) : (
                    <form className={styles.form} onSubmit={submit} noValidate>
                        <label>
                            Topic
                            <select value={values.topic} onChange={(e) => setValues({ ...values, topic: e.target.value })}>
                                {SUPPORT.topics.map((topic) => (
                                    <option key={topic}>{topic}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Booking ID (optional)
                            <input value={values.bookingId} onChange={(e) => setValues({ ...values, bookingId: e.target.value })} placeholder="e.g. TVB12345678" />
                        </label>
                        <label className={styles.full}>
                            How can we help?
                            <textarea rows={5} value={values.message} onChange={(e) => setValues({ ...values, message: e.target.value })} aria-invalid={Boolean(error)} />
                        </label>
                        {error && (
                            <p className={`${styles.error} ${styles.full}`} role="alert">
                                {error}
                            </p>
                        )}
                        <div className={styles.full}>
                            <button type="submit" className="btn btn-primary" disabled={sending}>
                                {sending ? "Sending..." : "Submit Request"}
                            </button>
                        </div>
                    </form>
                )}
            </section>
        </div>
    );
};

export default SupportView;