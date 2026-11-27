import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import { services } from "@/lib/constants/homeData";
import styles from "./Servicecards.module.css";

const ServiceCards = () => {
    return (
        <section className="section" aria-label="Our services">
            <div className={`container ${styles.grid}`}>
                {services.map((service) => (
                    <Link key={service.id} href={service.href} className={styles.card}>
                        <div className={styles.media}>
                            <Image
                                src={service.image}
                                alt=""
                                fill
                                sizes="(max-width: 767px) 100vw, 33vw"
                                className={styles.image}
                            />
                        </div>

                        <div className={styles.body}>
                            <div>
                                <h3 className={styles.title}>{service.title}</h3>
                                <p className={styles.text}>
                                    {service.lines[0]}
                                    <br />
                                    {service.lines[1]}
                                </p>
                            </div>
                            <span className={styles.arrow} style={{ background: service.color }}>
                                <RiArrowRightLine />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default ServiceCards;