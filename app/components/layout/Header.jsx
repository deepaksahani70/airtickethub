// "use client";

// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";
// import {
//     RiArrowDownSLine,
//     RiFlightTakeoffLine,
//     RiMenuLine,
//     RiCloseLine,
// } from "react-icons/ri";
// import { IN, US, GB, AE } from "country-flag-icons/react/3x2";
// import styles from "./Header.module.css";
// import { useAuth } from "../auth/AuthProvider";

// const currencies = [
//     {
//         code: "INR",
//         name: "Indian Rupee",
//         country: "India",
//         Flag: IN,
//     },
//     {
//         code: "USD",
//         name: "US Dollar",
//         country: "United States",
//         Flag: US,
//     },
//     {
//         code: "GBP",
//         name: "British Pound",
//         country: "United Kingdom",
//         Flag: GB,
//     },
//     {
//         code: "AED",
//         name: "UAE Dirham",
//         country: "United Arab Emirates",
//         Flag: AE,
//     },
// ];

// const Header = () => {

//     const [currencyOpen, setCurrencyOpen] = useState(false);
//     const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);
//     const [menuOpen, setMenuOpen] = useState(false);
//     const currencyRef = useRef(null);
//     const { user, openAuth, logout } = useAuth();

//     useEffect(() => {
//         const handleOutsideClick = (event) => {
//             if (
//                 currencyRef.current &&
//                 !currencyRef.current.contains(event.target)
//             ) {
//                 setCurrencyOpen(false);
//             }
//         };

//         document.addEventListener("mousedown", handleOutsideClick);
//         return () => {
//             document.removeEventListener(
//                 "mousedown",
//                 handleOutsideClick
//             );
//         };
//     }, []);

//     const handleCurrencyChange = (currency) => {
//         setSelectedCurrency(currency);
//         setCurrencyOpen(false);
//     };

//     const navigation = [
//         {
//             label: "Home",
//             href: "/",
//         },
//         {
//             label: "Flights",
//             href: "/flights",
//         },
//         {
//             label: "Hotels",
//             href: "/hotels",
//         },
//         {
//             label: "Trains",
//             href: "/trains",
//         },
//         {
//             label: "Deals",
//             href: "/offers",
//         },
//         {
//             label: "My Bookings",
//             href: "/account",
//         },
//     ];

//     const SelectedFlag = selectedCurrency.Flag;
//     return (
//         <>
//             <header className={styles.header}>
//                 <div className={`container ${styles.headerInner}`}>
//                     <Link
//                         href="/"
//                         className={styles.logo}
//                         aria-label="AirTicketHub"
//                     >
//                         <span className={styles.logoMark}>
//                             <RiFlightTakeoffLine />
//                         </span>
//                         <span className={styles.logoText}>
//                             <strong>AirTicketHub</strong>
//                             <small>Explore More</small>
//                         </span>
//                     </Link>

//                     <nav className={styles.desktopNav}>
//                         {navigation.map((item) => (
//                             <Link
//                                 key={item.label}
//                                 href={item.href}
//                                 className={styles.navLink}
//                             >
//                                 {item.label}
//                             </Link>
//                         ))}
//                     </nav>
//                     <div className={styles.headerRight}>
//                         <div className={styles.currency} ref={currencyRef}>
//                             <button
//                                 type="button"
//                                 className={styles.currencyTrigger}
//                                 onClick={() =>
//                                     setCurrencyOpen(
//                                         !currencyOpen
//                                     )
//                                 }
//                                 aria-expanded={currencyOpen}>
//                                 <SelectedFlag className={styles.flag} />
//                                 <span> {selectedCurrency.code}</span>
//                                 <RiArrowDownSLine
//                                     className={
//                                         currencyOpen
//                                             ? styles.rotate
//                                             : ""
//                                     }
//                                 />
//                             </button>
//                             {currencyOpen && (
//                                 <div className={styles.currencyDropdown}>
//                                     <div className={styles.currencyTitle}>
//                                         Select Currency
//                                     </div>
//                                     {currencies.map(
//                                         (currency) => {
//                                             const Flag = currency.Flag;
//                                             return (
//                                                 <button key={currency.code}
//                                                     type="button"
//                                                     className={`${styles.currencyOption}
//                                                     ${selectedCurrency.code === currency.code ? styles.currencySelected : ""}`}
//                                                     onClick={() =>
//                                                         handleCurrencyChange(
//                                                             currency
//                                                         )
//                                                     }
//                                                 >
//                                                     <Flag className={styles.optionFlag} />
//                                                     <span className={styles.currencyInfo}>
//                                                         <strong>{currency.code}</strong>
//                                                         <small>{currency.name}</small>
//                                                     </span>
//                                                     {selectedCurrency.code ===
//                                                         currency.code && (
//                                                             <span className={styles.check}>
//                                                                 ✓
//                                                             </span>
//                                                         )}
//                                                 </button>
//                                             );
//                                         }
//                                     )}
//                                 </div>
//                             )}
//                         </div>

//                         {/* <Link href="/auth/login" className={styles.login}>
//                             Login
//                         </Link>
//                         <Link href="/auth/register" className={styles.signup}>
//                             Sign Up
//                         </Link>
//                          */}
//                         {user ? (
//                             <>
//                                 <span className={styles.login}>Hi, {user.name.split(" ")[0]}</span>
//                                 {/* <span className={styles.login}><Link href="account">Hi, {user.name.split(" ")[0]}</Link></span> */}
//                                 <button type="button" className={styles.signup} onClick={logout}>Logout</button>
//                             </>
//                         ) : (
//                             <button type="button" className={styles.signup} onClick={() => openAuth()}>
//                                 Login / Sign Up
//                             </button>
//                         )}
//                         <button
//                             type="button"
//                             className={styles.menuButton}
//                             onClick={() => setMenuOpen(true)}
//                             aria-label="Open menu"
//                         >
//                             <RiMenuLine />
//                         </button>
//                     </div>
//                 </div>
//             </header>

//             <div
//                 className={`${styles.mobileOverlay} ${menuOpen ? styles.mobileOverlayActive : ""}`}
//                 onClick={() => setMenuOpen(false)}
//             />

//             <aside className={`${styles.mobileSidebar} ${menuOpen ? styles.mobileSidebarOpen : ""}`}>
//                 <div className={styles.mobileHeader}>
//                     <Link
//                         href="/"
//                         className={styles.logo}
//                         onClick={() => setMenuOpen(false)}
//                     >
//                         <span className={styles.logoMark}>
//                             <RiFlightTakeoffLine />
//                         </span>
//                         <span className={styles.logoText}>
//                             <strong>AirTicketHub</strong>
//                             <small>Explore More</small>
//                         </span>
//                     </Link>

//                     <button
//                         type="button"
//                         className={styles.closeButton}
//                         onClick={() => setMenuOpen(false)}
//                         aria-label="Close menu"
//                     >
//                         <RiCloseLine />
//                     </button>
//                 </div>

//                 <nav className={styles.mobileNav}>
//                     {navigation.map((item) => (
//                         <Link
//                             key={item.label}
//                             href={item.href}
//                             className={styles.mobileNavLink}
//                             onClick={() =>
//                                 setMenuOpen(false)
//                             }
//                         >
//                             {item.label}
//                         </Link>
//                     ))}
//                 </nav>

//                 <div className={styles.mobileActions}>
//                     {/* <Link
//                         href="/auth/login"
//                         className={styles.mobileLogin}
//                         onClick={() =>
//                             setMenuOpen(false)
//                         }
//                     >
//                         Login
//                     </Link>

//                     <Link
//                         href="/auth/register"
//                         className={styles.mobileSignup}
//                         onClick={() =>
//                             setMenuOpen(false)
//                         }
//                     >
//                         Sign Up
//                     </Link> */}
//                     {user ? (
//                         <button type="button" className={styles.mobileSignup} onClick={() => { logout(); setMenuOpen(false); }}>
//                             Logout
//                         </button>
//                     ) : (
//                         <button type="button" className={styles.mobileSignup} onClick={() => { setMenuOpen(false); openAuth(); }}>
//                             Login / Sign Up
//                         </button>
//                     )}
//                 </div>
//             </aside>
//         </>
//     );
// };

// export default Header;

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
    RiArrowDownSLine,
    RiFlightTakeoffLine,
    RiHome5Fill,
    RiHome5Line,
    RiMenuLine,
    RiCloseLine,
    RiSearchFill,
    RiSearchLine,
    RiSuitcase3Fill,
    RiSuitcase3Line,
    RiUserFill,
    RiUserLine,
} from "react-icons/ri";
import { IN, US, GB, AE } from "country-flag-icons/react/3x2";
import { useAuth } from "../auth/AuthProvider";
import styles from "./Header.module.css";
const currencies = [
    {
        code: "INR",
        name: "Indian Rupee",
        country: "India",
        Flag: IN,
    },
    {
        code: "USD",
        name: "US Dollar",
        country: "United States",
        Flag: US,
    },
    {
        code: "GBP",
        name: "British Pound",
        country: "United Kingdom",
        Flag: GB,
    },
    {
        code: "AED",
        name: "UAE Dirham",
        country: "United Arab Emirates",
        Flag: AE,
    },
];

const initial = (name = "") => (name.trim()[0] || "U").toUpperCase();

const Header = () => {
    const { user, ready, openAuth, logout } = useAuth();
    const pathname = usePathname();
    const [currencyOpen, setCurrencyOpen] = useState(false);
    const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);
    const [menuOpen, setMenuOpen] = useState(false);
    const currencyRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                currencyRef.current &&
                !currencyRef.current.contains(event.target)
            ) {
                setCurrencyOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener(
                "mousedown",
                handleOutsideClick
            );
        };
    }, []);

    const handleCurrencyChange = (currency) => {
        setSelectedCurrency(currency);
        setCurrencyOpen(false);
    };

    const navigation = [
        {
            label: "Home",
            href: "/",
        },
        {
            label: "Flights",
            href: "/flights",
        },
        {
            label: "Hotels",
            href: "/hotels",
        },
        {
            label: "Trains",
            href: "/trains",
        },
        {
            label: "Deals",
            href: "/offers",
        },
        {
            label: "My Bookings",
            href: "/account",
        },
    ];

    // phone bottom bar. needsLogin tabs open the login modal when logged out.
    const inAccount = pathname === "/account" || pathname.startsWith("/account/bookings");
    const tabs = [
        { label: "Home", href: "/", icon: RiHome5Line, activeIcon: RiHome5Fill, active: pathname === "/" },
        { label: "Search", href: "/flights", icon: RiSearchLine, activeIcon: RiSearchFill, active: ["/flights", "/hotels", "/trains"].some((path) => pathname.startsWith(path)) },
        { label: "Booking", href: "/account", icon: RiSuitcase3Line, activeIcon: RiSuitcase3Fill, active: inAccount, needsLogin: true },
        { label: "Account", href: "/account/profile", icon: RiUserLine, activeIcon: RiUserFill, active: pathname.startsWith("/account") && !inAccount, needsLogin: true },
    ];

    const SelectedFlag = selectedCurrency.Flag;
    return (
        <>
            <header className={styles.header}>
                <div className={`container ${styles.headerInner}`}>
                    <button
                        type="button"
                        className={styles.menuButton}
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open menu"
                    >
                        <RiMenuLine />
                    </button>

                    <Link
                        href="/"
                        className={styles.logo}
                        aria-label="AirTicketHub"
                    >
                        <span className={styles.logoMark}>
                            <RiFlightTakeoffLine />
                        </span>
                        <span className={styles.logoText}>
                            <strong>AirTicketHub</strong>
                            <small>Explore More</small>
                        </span>
                    </Link>

                    <nav className={styles.desktopNav}>
                        {navigation.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={styles.navLink}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <div className={styles.headerRight}>
                        <div className={styles.currency} ref={currencyRef}>
                            <button
                                type="button"
                                className={styles.currencyTrigger}
                                onClick={() =>
                                    setCurrencyOpen(
                                        !currencyOpen
                                    )
                                }
                                aria-expanded={currencyOpen}
                            >
                                <SelectedFlag className={styles.flag} />
                                <span> {selectedCurrency.code}</span>
                                <RiArrowDownSLine
                                    className={
                                        currencyOpen
                                            ? styles.rotate
                                            : ""
                                    }
                                />
                            </button>
                            {currencyOpen && (
                                <div className={styles.currencyDropdown}>
                                    <div className={styles.currencyTitle}>
                                        Select Currency
                                    </div>
                                    {currencies.map(
                                        (currency) => {
                                            const Flag = currency.Flag;
                                            return (
                                                <button key={currency.code}
                                                    type="button"
                                                    className={`${styles.currencyOption}
                                                    ${selectedCurrency.code === currency.code ? styles.currencySelected : ""}`}
                                                    onClick={() =>
                                                        handleCurrencyChange(
                                                            currency
                                                        )
                                                    }
                                                >
                                                    <Flag className={styles.optionFlag} />
                                                    <span className={styles.currencyInfo}>
                                                        <strong>{currency.code}</strong>
                                                        <small>{currency.name}</small>
                                                    </span>
                                                    {selectedCurrency.code ===
                                                        currency.code && (
                                                            <span className={styles.check}>
                                                                ✓
                                                            </span>
                                                        )}
                                                </button>
                                            );
                                        }
                                    )}
                                </div>
                            )}
                        </div>

                        {/* wait for the saved login to load so the button does not flash */}
                        {ready && !user && (
                            <>
                                <button type="button" className={styles.login} onClick={() => openAuth()}>
                                    Login
                                </button>
                                <button type="button" className={styles.signup} onClick={() => openAuth()}>
                                    Sign Up
                                </button>
                            </>
                        )}
                        {ready && user && (
                            <Link href="/account/profile" className={styles.avatar} aria-label="My profile">
                                {user.avatar ? <img src={user.avatar} alt="" /> : initial(user.name)}
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <div
                className={`${styles.mobileOverlay} ${menuOpen ? styles.mobileOverlayActive : ""}`}
                onClick={() => setMenuOpen(false)}
            />

            <aside className={`${styles.mobileSidebar} ${menuOpen ? styles.mobileSidebarOpen : ""}`}>
                <div className={styles.mobileHeader}>
                    <Link
                        href="/"
                        className={styles.logo}
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className={styles.logoMark}>
                            <RiFlightTakeoffLine />
                        </span>
                        <span className={styles.logoText}>
                            <strong>AirTicketHub</strong>
                            <small>Explore More</small>
                        </span>
                    </Link>

                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close menu"
                    >
                        <RiCloseLine />
                    </button>
                </div>

                <nav className={styles.mobileNav}>
                    {navigation.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={styles.mobileNavLink}
                            onClick={() =>
                                setMenuOpen(false)
                            }
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.mobileActions}>
                    {user ? (
                        <>
                            <Link href="/account/profile" className={styles.mobileLogin} onClick={() => setMenuOpen(false)}>
                                {user.name}
                            </Link>
                            <button
                                type="button"
                                className={styles.mobileSignup}
                                onClick={() => {
                                    setMenuOpen(false);
                                    logout();
                                }}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <button
                            type="button"
                            className={styles.mobileSignup}
                            onClick={() => {
                                setMenuOpen(false);
                                openAuth();
                            }}
                        >
                            Login / Sign Up
                        </button>
                    )}
                </div>
            </aside>

            <nav className={styles.tabBar} aria-label="Quick navigation">
                {tabs.map((tab) => {
                    const Icon = tab.active ? tab.activeIcon : tab.icon;
                    const content = (
                        <>
                            <Icon aria-hidden="true" />
                            <span>{tab.label}</span>
                        </>
                    );
                    const className = `${styles.tab} ${tab.active ? styles.tabActive : ""}`;
                    return tab.needsLogin && !user ? (
                        <button key={tab.label} type="button" className={className} onClick={() => openAuth()}>
                            {content}
                        </button>
                    ) : (
                        <Link key={tab.label} href={tab.href} className={className} aria-current={tab.active ? "page" : undefined}>
                            {content}
                        </Link>
                    );
                })}
            </nav>
        </>
    );
};

export default Header;