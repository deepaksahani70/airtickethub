import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import { offers } from "../../../../lib/constants/homeData";
import styles from "./OfferBanners.module.css"

const OfferBanners = () => {
    return (
        <section className="section " aria-label="Offers">
            <div className={`container ${styles.grid}`}>
                {offers.map((offer) => (
                    <article
                        key={offer.id}
                        className={`${styles.banner} ${styles[offer.tone]}`}
                    >
                        <div className={styles.content}>
                            <span className={styles.tag}>{offer.tag}</span>
                            <h3 className={styles.title}>{offer.title}</h3>
                            <p className={styles.text}>{offer.text}</p>
                            <Link href={offer.href} className="btn btn-dark">
                                {offer.cta}
                                <RiArrowRightLine />
                            </Link>
                        </div>

                        <div className={styles.media} aria-hidden="true">
                            <Image
                                src={offer.image}
                                alt=""
                                fill
                                sizes="(max-width: 767px) 50vw, 30vw"
                                className={styles.image}
                            />
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default OfferBanners;