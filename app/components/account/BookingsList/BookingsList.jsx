"use client";

import { useState } from "react";
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine, RiFileCopyLine, RiHotelBedLine, RiPlaneLine, RiTrainLine } from "react-icons/ri";
import EmptyState from "../../common/EmptyState/EmptyState";
import { formatINR } from "../../../../lib/utils/formatCurrency";
import { fromISODate } from "../../../../lib/utils/dateHelpers";
import { formatShortDay } from "../../../../lib/utils/searchHelpers";
import styles from "./BookingsList.module.css";

const TYPE_ICON = { flight: RiPlaneLine, hotel: RiHotelBedLine, train: RiTrainLine };
const STATUS_LABEL = { confirmed: "Confirmed", upcoming: "Upcoming", completed: "Completed", cancelled: "Cancelled" };

// "Upcoming" tab also holds confirmed bookings
const TABS = [
    { id: "all", label: "All Bookings", test: () => true },
    { id: "upcoming", label: "Upcoming", test: (b) => b.status === "upcoming" || b.status === "confirmed" },
    { id: "completed", label: "Completed", test: (b) => b.status === "completed" },
    { id: "cancelled", label: "Cancelled", test: (b) => b.status === "cancelled" },
];

const formatDates = (booking) => {
    const year = fromISODate(booking.endDate ?? booking.date).getFullYear();
    const start = formatShortDay(fromISODate(booking.date));
    return booking.endDate ? `${start} - ${formatShortDay(fromISODate(booking.endDate))} ${year}` : `${start} ${year}`;
};

// Second button of a card depends on type and status. href values are placeholders for your real routes / API.
const secondAction = (booking) => {
    if (booking.status === "cancelled") return { label: "Book Again", href: `/${booking.type}s`, primary: true };
    if (booking.status === "completed") return { label: "Book Again", href: `/${booking.type}s`, primary: true };
    if (booking.status === "upcoming" && booking.type === "train") return { label: "Cancel Ticket", href: `/account/cancellations?booking=${booking.id}` };
    return { label: booking.type === "hotel" ? "Download Voucher" : "Download E-Ticket", href: `/api/bookings/${booking.id}/download`, primary: true };
};

const BookingsList = ({ bookings }) => {
    const [tab, setTab] = useState("all");
    const [copied, setCopied] = useState("");

    const active = TABS.find((item) => item.id === tab);
    const visible = bookings.filter(active.test);

    const copy = async (id) => {
        try {
            await navigator.clipboard.writeText(id);
            setCopied(id);
            setTimeout(() => setCopied(""), 1800);
        } catch {
            /* clipboard blocked - the id is still visible */
        }
    };

    return (
        <>
            <div className={styles.tabs} role="tablist" aria-label="Booking status">
                {TABS.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={tab === item.id}
                        className={`${styles.tab} ${tab === item.id ? styles.on : ""}`}
                        onClick={() => setTab(item.id)}
                    >
                        {item.label} ({bookings.filter(item.test).length})
                    </button>
                ))}
            </div>

            {visible.length === 0 ? (
                <EmptyState title="No bookings here yet" text="Your bookings will show up here." action={{ label: "Book a trip", href: "/flights" }} />
            ) : (
                <ul className={styles.list}>
                    {visible.map((booking) => {
                        const Icon = TYPE_ICON[booking.type];
                        const second = secondAction(booking);
                        return (
                            <li key={booking.id} className={styles.card}>
                                <div className={styles.photo}>
                                    {booking.image ? <img src={booking.image} alt="" /> : <Icon size={34} aria-hidden="true" />}
                                </div>

                                <div className={styles.info}>
                                    <div className={styles.head}>
                                        <span className={`${styles.status} ${styles[booking.status]}`}>{STATUS_LABEL[booking.status]}</span>
                                        <span className={styles.ref}>
                                            Booking ID: {booking.id}
                                            <button type="button" onClick={() => copy(booking.id)} aria-label={`Copy booking ID ${booking.id}`}>
                                                {copied === booking.id ? <RiCheckLine size={14} /> : <RiFileCopyLine size={14} />}
                                            </button>
                                        </span>
                                    </div>

                                    <h2 className={styles.title}>{booking.title}</h2>
                                    <p className={styles.line}>
                                        <Icon size={15} aria-hidden="true" /> {formatDates(booking)} <i aria-hidden="true">•</i> {booking.travellers}
                                    </p>
                                    <p className={styles.line}>{booking.detail}</p>
                                </div>

                                <div className={styles.buy}>
                                    <strong className={styles.price}>{formatINR(booking.amount)}</strong>
                                    <div className={styles.actions}>
                                        <Link href={`/account/bookings/${booking.id}`} className="btn btn-outline">
                                            View Details
                                        </Link>
                                        <Link href={second.href} className={`btn ${second.primary ? "btn-primary" : "btn-outline"}`}>
                                            {second.label}
                                        </Link>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}

            <section className={styles.promo}>
                <div>
                    <h2>Plan Your Next Trip</h2>
                    <p>Discover amazing destinations with AirTicketHub</p>
                </div>
                <Link href="/flights" className="btn btn-primary">
                    Explore Now <RiArrowRightLine size={16} aria-hidden="true" />
                </Link>
            </section>
        </>
    );
};

export default BookingsList;