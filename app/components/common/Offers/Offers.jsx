import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiPriceTag3Line } from "react-icons/ri";
import styles from "./Offers.module.css";

const Offers = ({ data }) => {
    const { tag, title, text, cta, href, image } = data;

    return (
        <section className={styles.section} aria-label="Special offers">
            <div className="container">
                <div className={styles.banner}>
                    <div className={styles.content}>
                        <span className={styles.tag}>
                            <RiPriceTag3Line />
                            {tag}
                        </span>
                        <h2 className={styles.title}>{title}</h2>
                        <p className={styles.text}>{text}</p>
                        <Link href={href} className="btn btn-primary">
                            {cta}
                            <RiArrowRightLine />
                        </Link>
                    </div>

                    <div className={styles.media} aria-hidden="true">
                        <Image
                            src={image}
                            alt=""
                            fill
                            sizes="(max-width: 767px) 100vw, 55vw"
                            className={styles.image}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Offers;