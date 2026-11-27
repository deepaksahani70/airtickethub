import Link from "next/link";
import {
    RiFacebookFill,
    RiFlightTakeoffLine,
    RiInstagramLine,
    RiLinkedinFill,
    RiMailFill,
    RiMapPinFill,
    RiPhoneFill,
    RiShieldCheckFill,
    RiTwitterXFill,
    RiYoutubeFill,
} from "react-icons/ri";
import styles from "./Footer.module.css";

const QUICK_LINKS = [
    { label: "Home", href: "/" },
    { label: "Flights", href: "/flights" },
    { label: "Hotels", href: "/hotels" },
    { label: "Trains", href: "/trains" },
    { label: "My Bookings", href: "/account/bookings" },
    { label: "Contact Us", href: "/contact" },
];

const SUPPORT_LINKS = [
    { label: "Help Center", href: "/help" },
    { label: "Cancellation Policy", href: "/cancellation-policy" },
    { label: "Refund Policy", href: "/cancellation-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy-policy" },
];

const SOCIALS = [
    { label: "Facebook", Icon: RiFacebookFill },
    { label: "Instagram", Icon: RiInstagramLine },
    { label: "YouTube", Icon: RiYoutubeFill },
    { label: "LinkedIn", Icon: RiLinkedinFill },
    { label: "X", Icon: RiTwitterXFill },
];

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <div className={styles.brand}>
                    <Link href="/" className={styles.logo} aria-label="AirTicketHub">
                        <span className={styles.logoMark}>
                            <RiFlightTakeoffLine />
                        </span>
                        <span className={styles.logoText}>
                            <strong>AirTicketHub</strong>
                            <small>Explore More</small>
                        </span>
                    </Link>

                    <p className={styles.about}>
                        Your trusted travel partner for flights, hotels and train
                        bookings. Explore the world with ease and confidence.
                    </p>

                    <div className={styles.socials}>
                        {SOCIALS.map(({ label, Icon }) => (
                            <a key={label} href="#" aria-label={label} className={styles.social}>
                                <Icon />
                            </a>
                        ))}
                    </div>
                </div>

                <nav aria-label="Quick links">
                    <h4 className={styles.heading}>Quick Links</h4>
                    <ul className={styles.list}>
                        {QUICK_LINKS.map((item) => (
                            <li key={item.label}>
                                <Link href={item.href} className={styles.link}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav aria-label="Support">
                    <h4 className={styles.heading}>Support</h4>
                    <ul className={styles.list}>
                        {SUPPORT_LINKS.map((item) => (
                            <li key={item.label}>
                                <Link href={item.href} className={styles.link}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h4 className={styles.heading}>Contact Us</h4>
                    <ul className={styles.list}>
                        <li className={styles.contact}>
                            <RiPhoneFill />
                            <a href="tel:+919876543210" className={styles.link}>
                                +91 98765 43210
                            </a>
                        </li>
                        <li className={styles.contact}>
                            <RiMailFill />
                            <a href="mailto:support@airtickethub.com" className={styles.link}>
                                support@airtickethub.com
                            </a>
                        </li>
                        <li className={styles.contact}>
                            <RiMapPinFill />
                            <span>New Delhi, India</span>
                        </li>
                    </ul>

                    <div className={styles.payments}>
                        <span className={styles.paymentsTitle}>
                            <RiShieldCheckFill />
                            Secure Payments
                        </span>
                        <div className={styles.logos}>
                            <span className={styles.visa}>VISA</span>
                            <span className={styles.mastercard} aria-label="Mastercard">
                                <i />
                                <i />
                            </span>
                            <span className={styles.rupay}>RuPay</span>
                            <span className={styles.upi}>UPI</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className={`container ${styles.bottomInner}`}>
                    <p className={styles.copy}>
                        © {new Date().getFullYear()} AirTicketHub. All rights reserved.
                    </p>
                    <p className={styles.tagline}>Explore &bull; Book &bull; Travel</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;