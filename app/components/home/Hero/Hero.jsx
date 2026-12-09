import Image from "next/image";
import SearchBox from "../SearchBox/SearchBox";
import styles from "./Hero.module.css";

const DEFAULT_POINTS = ["Best prices", "Easy booking", "Trusted by millions"];

const Hero = ({
    image = "/images/banner-img.png",
    eyebrow = "Your Next Journey Awaits",
    lineOne = "Book Flights, Hotels & Trains ",
    lineTwo = "All in",
    accent = "One Place",
    points = DEFAULT_POINTS,
    activeTab = "flights",
    children
}) => {
    return (
        <section className={styles.hero}>
            <div className={styles.bg}>
                <Image
                    src={image}
                    alt=""
                    fill
                    sizes="100vw"
                    loading="eager"
                    fetchPriority="high"
                    className={styles.image}
                />
                <div className={styles.overlay} />
            </div>

            <div className={`container ${styles.content}`}>
                <p className={styles.eyebrow}>{eyebrow}</p>
                <h1 className={styles.title}>
                    {lineOne}
                    <br />
                    {lineTwo} <span className={styles.accent}>{accent}</span>
                </h1>
                <ul className={styles.points}>
                    {points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
                <div className={styles.searchWrap}>
                    <SearchBox active={activeTab}>{children}</SearchBox>
                </div>
            </div>
        </section>
    );
};

export default Hero;