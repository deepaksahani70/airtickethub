"use client";

import { useState } from "react";
import Image from "next/image";
import { RiImageLine } from "react-icons/ri";
import styles from "./PhotoGallery.module.css";

// images = array of URLs. Empty array -> clean placeholder (no random photos).
const PhotoGallery = ({ images = [], alt = "" }) => {
    const [active, setActive] = useState(0);

    if (images.length === 0) {
        return (
            <div className={`${styles.main} ${styles.empty}`}>
                <RiImageLine size={44} aria-hidden="true" />
                <span>Photos coming soon</span>
            </div>
        );
    }

    return (
        <div className={styles.wrap}>
            <div className={styles.main}>
                <Image src={images[active]} alt={alt} fill sizes="(max-width: 991px) 100vw, 760px" className={styles.img} priority />
            </div>
            {images.length > 1 && (
                <ul className={styles.thumbs}>
                    {images.map((src, index) => (
                        <li key={src}>
                            <button
                                type="button"
                                className={`${styles.thumb} ${index === active ? styles.on : ""}`}
                                onClick={() => setActive(index)}
                                aria-label={`Show photo ${index + 1}`}
                                aria-current={index === active}
                            >
                                <Image src={src} alt="" fill sizes="110px" className={styles.img} />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default PhotoGallery;
