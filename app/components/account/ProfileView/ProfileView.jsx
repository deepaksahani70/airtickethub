"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { RiArrowDownSLine, RiArrowRightLine, RiCameraFill, RiMailLine, RiPencilLine, RiPlaneLine, RiSettings3Line, RiShieldCheckFill, RiUserLine } from "react-icons/ri";
import { useAuth } from "../../auth/AuthProvider";
import { saveProfile } from "../../../../lib/services/accountService";
import styles from "./ProfileView.module.css";

const SEATS = ["No preference", "Window", "Aisle"];
const MEALS = ["No preference", "Veg", "Non-Veg", "Jain"];

// shrink the chosen photo to 240px so it is small enough to keep in the browser / send to an API
const toAvatar = (file) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
            const image = new Image();
            image.onerror = reject;
            image.onload = () => {
                const size = 240;
                const side = Math.min(image.width, image.height);
                const canvas = document.createElement("canvas");
                canvas.width = size;
                canvas.height = size;
                canvas.getContext("2d").drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
                resolve(canvas.toDataURL("image/jpeg", 0.85));
            };
            image.src = reader.result;
        };
        reader.readAsDataURL(file);
    });

const Switch = ({ checked, onChange, label }) => (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} className={`${styles.switch} ${checked ? styles.on : ""}`} onClick={() => onChange(!checked)}>
        <span />
    </button>
);

// Row card that opens/closes. `children` is the panel.
const Row = ({ icon: Icon, title, text, children, right }) => {
    const [open, setOpen] = useState(false);
    return (
        <section className={styles.row}>
            <div className={styles.rowHead}>
                <span className={styles.rowIcon}>
                    <Icon size={22} aria-hidden="true" />
                </span>
                <div className={styles.rowText}>
                    <strong>{title}</strong>
                    <span>{text}</span>
                </div>
                {right ?? (
                    <button type="button" className={styles.chevron} onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={`${open ? "Close" : "Open"} ${title}`}>
                        <RiArrowDownSLine size={22} className={open ? styles.flip : ""} />
                    </button>
                )}
            </div>
            {open && <div className={styles.panel}>{children}</div>}
        </section>
    );
};

const ProfileContent = ({ user }) => {
    const { updateUser, logout } = useAuth();
    const fileRef = useRef(null);

    const [editing, setEditing] = useState(false);
    const [openMobile, setOpenMobile] = useState(false); // phone: Personal Information is a row that opens
    const [form, setForm] = useState({ name: user.name ?? "", email: user.email ?? "" });
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [notice, setNotice] = useState("");

    const flash = (text) => {
        setNotice(text);
        setTimeout(() => setNotice(""), 2500);
    };

    const startEdit = () => {
        setForm({ name: user.name ?? "", email: user.email ?? "" });
        setError("");
        setEditing(true);
    };

    const save = async (event) => {
        event.preventDefault();
        if (!form.name.trim()) return setError("Enter your name");
        if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email");
        setSaving(true);
        await saveProfile(form);
        updateUser({ name: form.name.trim(), email: form.email.trim() });
        setSaving(false);
        setEditing(false);
        flash("Profile updated");
    };

    const pickPhoto = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        if (!file.type.startsWith("image/")) return flash("Please choose an image file");
        try {
            updateUser({ avatar: await toAvatar(file) });
            flash("Photo updated");
        } catch {
            flash("Could not read that photo");
        }
    };

    const prefs = user.prefs ?? {};
    const settings = user.settings ?? { sms: true, email: true };
    const setPref = (name, value) => updateUser({ prefs: { ...prefs, [name]: value } });
    const setSetting = (name, value) => updateUser({ settings: { ...settings, [name]: value } });

    return (
        <div className={styles.wrap}>
            {notice && (
                <p className={styles.notice} role="status">
                    {notice}
                </p>
            )}

            {/* ---------- Personal information ---------- */}
            <section className={`${styles.card} ${openMobile ? styles.openMobile : ""}`}>
                <header className={styles.cardHead}>
                    <h2>
                        <RiUserLine size={22} aria-hidden="true" />
                        <span>
                            Personal Information
                            <small>View and edit your details</small>
                        </span>
                    </h2>
                    {!editing && (
                        <button type="button" className={styles.editBtn} onClick={startEdit}>
                            <RiPencilLine size={16} aria-hidden="true" /> Edit Profile
                        </button>
                    )}
                    <button type="button" className={styles.mobileToggle} onClick={() => setOpenMobile((value) => !value)} aria-expanded={openMobile} aria-label="Personal Information">
                        <RiArrowDownSLine size={22} className={openMobile ? styles.flip : ""} />
                    </button>
                </header>

                <div className={styles.personal}>
                    <div className={styles.photoBox}>
                        <div className={styles.photo}>
                            {user.avatar ? <img src={user.avatar} alt="Your profile photo" /> : <span>{(user.name ?? "U").slice(0, 1).toUpperCase()}</span>}
                            <button type="button" className={styles.camera} onClick={() => fileRef.current?.click()} aria-label="Change photo">
                                <RiCameraFill size={16} />
                            </button>
                        </div>
                        <button type="button" className={styles.linkBtn} onClick={() => fileRef.current?.click()}>
                            Change Photo
                        </button>
                        <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
                    </div>

                    {editing ? (
                        <form className={styles.form} onSubmit={save} noValidate>
                            <label>
                                Full Name
                                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                            </label>
                            <label>
                                Email Address
                                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" placeholder="you@example.com" />
                            </label>
                            <label>
                                Mobile Number
                                <input value={user.mobile ?? ""} readOnly disabled />
                                <small>To change your number, contact support.</small>
                            </label>
                            {error && (
                                <p className={styles.error} role="alert">
                                    {error}
                                </p>
                            )}
                            <div className={styles.formActions}>
                                <button type="submit" className="btn btn-primary" disabled={saving}>
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>
                                <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <dl className={styles.details}>
                            <div>
                                <dt>Full Name</dt>
                                <dd>{user.name}</dd>
                            </div>
                            <div>
                                <dt>Email Address</dt>
                                <dd>{user.email || "Not added"}</dd>
                            </div>
                            <div>
                                <dt>Mobile Number</dt>
                                <dd>{user.mobile || "Not added"}</dd>
                            </div>
                        </dl>
                    )}
                </div>
            </section>

            {/* ---------- Settings rows (one joined card on phones) ---------- */}
            <div className={styles.rows}>
                <Row icon={RiSettings3Line} title="Account Settings" text="Manage your account preferences and security">
                    <ul className={styles.options}>
                        <li>
                            <span>SMS alerts for bookings</span>
                            <Switch checked={settings.sms} onChange={(value) => setSetting("sms", value)} label="SMS alerts" />
                        </li>
                        <li>
                            <span>Email confirmations and tickets</span>
                            <Switch checked={settings.email} onChange={(value) => setSetting("email", value)} label="Email confirmations" />
                        </li>
                        <li>
                            <span>Sign out from this device</span>
                            <button type="button" className={styles.linkBtn} onClick={logout}>
                                Logout
                            </button>
                        </li>
                    </ul>
                </Row>

                <Row icon={RiPlaneLine} title="Travel Preferences" text="Set your travel preferences">
                    <div className={styles.prefs}>
                        <label>
                            Seat preference
                            <select value={prefs.seat ?? SEATS[0]} onChange={(e) => setPref("seat", e.target.value)}>
                                {SEATS.map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Meal preference
                            <select value={prefs.meal ?? MEALS[0]} onChange={(e) => setPref("meal", e.target.value)}>
                                {MEALS.map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Home airport / city
                            <input value={prefs.home ?? ""} onChange={(e) => setPref("home", e.target.value)} placeholder="e.g. Delhi" />
                        </label>
                    </div>
                </Row>

                <Row
                    icon={RiMailLine}
                    title="Newsletter Subscription"
                    text="Get the latest travel deals and offers"
                    right={<Switch checked={user.newsletter ?? true} onChange={(value) => updateUser({ newsletter: value })} label="Newsletter subscription" />}
                />
            </div>

            {/* ---------- Secure banner ---------- */}
            <aside className={styles.secure}>
                <RiShieldCheckFill size={44} aria-hidden="true" />
                <div>
                    <strong>Your account is secure</strong>
                    <span>We take your privacy and security seriously.</span>
                </div>
                <Link href="/privacy-policy" className={styles.more}>
                    Learn more <RiArrowRightLine size={16} aria-hidden="true" />
                </Link>
            </aside>
        </div>
    );
};

// user is null until the saved login is restored (or when logged out) - AccountShell shows the login prompt then
const ProfileView = () => {
    const { user } = useAuth();
    return user ? <ProfileContent user={user} /> : null;
};

export default ProfileView;