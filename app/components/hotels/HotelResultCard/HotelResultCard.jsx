"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiHeart3Fill, RiHeart3Line, RiHotelLine, RiMapPin2Line, RiStarFill, RiWifiLine, RiCupLine, RiParkingBoxLine, RiWaterFlashLine } from "react-icons/ri";
import { formatINR } from "../../../../lib/utils/formatCurrency";
import styles from "./HotelResultCard.module.css";

const AMENITY_ICONS = { wifi: RiWifiLine, breakfast: RiCupLine, parking: RiParkingBoxLine, pool: RiWaterFlashLine };

// Named HotelResultCard so it doesn't clash with the home page's HotelCard.
// amenityLabels = { wifi: "Free WiFi", ... } from the service meta

const HotelResultCard = ({ hotel, query, amenityLabels = {} }) => {
    const [saved, setSaved] = useState(false);
    const nights = `${hotel.nights} night${hotel.nights > 1 ? "s" : ""}`;

    return (
        <article className={styles.card}>
            <div className={styles.photo}>
                {hotel.image ? (
                    <Image src={hotel.image} alt={hotel.name} fill sizes="(max-width: 767px) 100vw, 260px" className={styles.img} />
                ) : (
                    <span className={styles.noImage} aria-hidden="true">
                        <RiHotelLine size={40} />
                    </span>
                )}
                {hotel.badge && <span className={styles.badge}>{hotel.badge}</span>}
                <button
                    type="button"
                    className={`${styles.heart} ${saved ? styles.saved : ""}`}
                    aria-pressed={saved}
                    aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                    onClick={() => setSaved((value) => !value)}
                >
                    {saved ? <RiHeart3Fill size={18} /> : <RiHeart3Line size={18} />}
                </button>
            </div>

            <div className={styles.body}>
                <span className={styles.stars} aria-label={`${hotel.stars} star hotel`}>
                    {Array.from({ length: hotel.stars }, (_, i) => (
                        <RiStarFill key={i} size={13} />
                    ))}
                </span>
                <h3 className={styles.name}>{hotel.name}</h3>
                <p className={styles.location}>
                    <RiMapPin2Line size={14} />
                    {hotel.location} · {hotel.distanceFromCenterKm} km from centre
                </p>

                <ul className={styles.amenities}>
                    {hotel.amenities.slice(0, 4).map((id) => {
                        const Icon = AMENITY_ICONS[id];
                        return (
                            <li key={id}>
                                {Icon && <Icon size={14} />}
                                {amenityLabels[id] ?? id}
                            </li>
                        );
                    })}
                </ul>

                {hotel.freeCancellation && <span className={styles.free}>Free cancellation</span>}
            </div>

            <div className={styles.buy}>
                <div className={styles.rating}>
                    <span className={styles.score}>{hotel.rating.toFixed(1)}</span>
                    <span>
                        <strong>{hotel.ratingLabel}</strong>
                        <small>{hotel.reviewsLabel} reviews</small>
                    </span>
                </div>

                <div className={styles.priceBox}>
                    {hotel.originalPrice && <del className={styles.old}>{formatINR(hotel.originalPrice)}</del>}
                    <strong className={styles.price}>{formatINR(hotel.pricePerNight)}</strong>
                    <span className={styles.per}>per night · taxes extra</span>
                    <small className={styles.total}>
                        {formatINR(hotel.totalPrice)} for {nights}
                    </small>
                </div>

                <Link href={`/hotels/${encodeURIComponent(hotel.id)}?${query}`} className="btn btn-primary">
                    View Details
                </Link>
            </div>
        </article>
    );
};

export default HotelResultCard;
