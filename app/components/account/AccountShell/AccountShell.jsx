"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    RiArrowRightLine,
    RiArrowRightSLine,
    RiCameraFill,
    RiCalendarCheckLine,
    RiHeadphoneLine,
    RiLogoutBoxRLine,
    RiMapPinLine,
    RiQuestionLine,
    RiUserLine,
} from "react-icons/ri";
import EmptyState from "../../common/EmptyState/EmptyState";
import ResultsBanner from "../../search/ResultsBanner/ResultsBanner";
import { useAuth } from "../../auth/AuthProvider";
import styles from "./AccountShell.module.css";

// Sidebar links + the banner text of each page. match = extra path prefixes that keep the link active.
const NAV = [
    { label: "My Bookings", href: "/account", icon: RiCalendarCheckLine, match: ["/account/bookings"], subtitle: "Manage your bookings, profile and preferences" },
    { label: "My Profile", href: "/account/profile", icon: RiUserLine, subtitle: "Manage your personal information" },
    { label: "Saved Addresses", href: "/account/addresses", icon: RiMapPinLine, subtitle: "Manage your saved addresses" },
    { label: "Support", href: "/account/support", icon: RiQuestionLine, subtitle: "We are here to help you 24x7" },
];

const initials = (name = "") =>
    name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("") || "U";

// Account layout: login gate + profile card + menu on the left, page content (children) on the right.
const AccountShell = ({ children }) => {
    const { user, ready, openAuth, logout } = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    const isActive = (item) => pathname === item.href || (item.match ?? []).some((prefix) => pathname.startsWith(prefix)) || (item.href !== "/account" && pathname.startsWith(item.href));
    const isHome = pathname === "/account";
    const current = NAV.find(isActive) ?? NAV[0];
    const banner = (
        <ResultsBanner
            image="/images/banner-img.png"
            title={current.label === "My Bookings" ? "My Account" : current.label}
            meta={[current.subtitle]}
            overlap={0}
        />
    );

    if (!ready) return banner;
    if (!user) {
        return (
            <>
                {banner}
                <div className={`container ${styles.gate}`}>
                    <EmptyState
                        icon={RiUserLine}
                        title="Login to see your account"
                        text="Login with your mobile number to view bookings, your profile and saved addresses."
                        action={{ label: "Login / Sign Up", onClick: () => openAuth() }}
                    />
                </div>
            </>
        );
    }

    return (
        <>
            {banner}
            <div className={`container ${styles.layout} ${isHome ? "" : styles.inner}`}>
                <aside className={styles.side}>
                    <div className={styles.profile}>
                        <Link href="/account/profile" className={styles.avatarWrap} aria-label="Change profile photo">
                            <span className={styles.avatar} aria-hidden="true">
                                {user.avatar ? <img src={user.avatar} alt="" /> : initials(user.name)}
                            </span>
                            <span className={styles.camera} aria-hidden="true">
                                <RiCameraFill size={14} />
                            </span>
                        </Link>
                        <div>
                            <strong className={styles.name}>{user.name}</strong>
                            <span className={styles.contact}>{user.email || user.mobile}</span>
                        </div>
                    </div>

                    {/* on phones the menu shows only on the My Account home, like the design */}
                    <nav aria-label="Account" className={styles.nav}>
                        <ul className={styles.menu}>
                            {NAV.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item);
                                return (
                                    <li key={item.href}>
                                        <Link href={item.href} className={`${styles.link} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined}>
                                            <Icon size={20} aria-hidden="true" />
                                            {item.label}
                                            <RiArrowRightSLine size={18} className={styles.chevron} aria-hidden="true" />
                                        </Link>
                                    </li>
                                );
                            })}
                            <li>
                                <button
                                    type="button"
                                    className={styles.link}
                                    onClick={() => {
                                        logout();
                                        router.push("/");
                                    }}
                                >
                                    <RiLogoutBoxRLine size={20} aria-hidden="true" />
                                    Logout
                                    <RiArrowRightSLine size={18} className={styles.chevron} aria-hidden="true" />
                                </button>
                            </li>
                        </ul>
                    </nav>

                    <div className={styles.help}>
                        <RiHeadphoneLine size={34} aria-hidden="true" />
                        <strong>Need Help?</strong>
                        <p>Our support team is here for you anytime.</p>
                        <Link href="/account/support" className="btn btn-primary">
                            Contact Support <RiArrowRightLine size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </aside>

                <div className={styles.content}>{children}</div>
            </div>
        </>
    );
};

export default AccountShell;