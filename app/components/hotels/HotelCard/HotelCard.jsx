"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    RiDropLine,
    RiHeartFill,
    RiHeartLine,
    RiHeartPulseLine,
    RiLeafLine,
    RiMapPinLine,
    RiRestaurant2Line,
    RiStarFill,
    RiWifiLine,
} from "react-icons/ri";
import styles from "./HotelCard.module.css";

const AMENITY_ICONS = {
    wifi: RiWifiLine,
    pool: RiDropLine,
    spa: RiLeafLine,
    gym: RiHeartPulseLine,
};

const HotelCard = ({
    name,
    location,
    badge,
    rating,
    reviews,
    amenities = [],
    breakfast = false,
    price,
    image,
    href,
}) => {
    const [saved, setSaved] = useState(false);

    return (
        <article className={styles.card}>
            <div className={styles.media}>
                <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(max-width: 767px) 78vw, (max-width: 1199px) 50vw, 25vw"
                    className={styles.image}
                />

                {badge && (
                    <span className={`${styles.badge} ${styles[badge.tone]}`}>{badge.label}</span>
                )}

                <button
                    type="button"
                    className={`${styles.heart} ${saved ? styles.heartActive : ""}`}
                    onClick={() => setSaved(!saved)}
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${name} from saved hotels` : `Save ${name}`}
                >
                    {saved ? <RiHeartFill /> : <RiHeartLine />}
                </button>
            </div>

            <div className={styles.body}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.location}>
                    <RiMapPinLine />
                    {location}
                </p>
                <p className={styles.rating}>
                    <RiStarFill />
                    <strong>{rating}</strong>
                    <span>({reviews} reviews)</span>
                </p>
                <ul className={styles.amenities}>
                    {amenities.map((amenity) => {
                        const Icon = AMENITY_ICONS[amenity.id];
                        return (
                            <li key={amenity.id}>
                                {Icon && <Icon />}
                                {amenity.label}
                            </li>
                        );
                    })}
                    {breakfast && (
                        <li className={styles.breakfast}>
                            <RiRestaurant2Line />
                            Breakfast included
                        </li>
                    )}
                </ul>

                <div className={styles.footer}>
                    <p className={styles.price}>
                        <strong>₹ {price.toLocaleString("en-IN")}</strong>
                        <span> / night</span>
                    </p>
                    <Link href={href} className={`btn btn-orange ${styles.book}`}>
                        Book Now
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default HotelCard;