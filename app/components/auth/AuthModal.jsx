"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { RiArrowDownSLine, RiCheckLine, RiCloseLine, RiPlaneFill } from "react-icons/ri";
import { checkMobile, DEMO_OTP, registerUser, sendOtp, socialAuth, verifyOtp } from "../../../lib/services/authService";
import styles from "./AuthModal.module.css";

/*
  "Login or Create an account" with mobile number + OTP.
  Steps:  mobile -> otp -> (new users only) profile -> done
  State lives in <Steps/>, which unmounts when the modal closes, so every open starts fresh.
*/
const BRAND = "AirTicketHub";
const COUNTRY_CODES = ["+91", "+1", "+44", "+971", "+65", "+61"];
const RESEND_SECONDS = 30;

const Steps = ({ onAuthenticated, onClose }) => {
    const [step, setStep] = useState("mobile");
    const [code, setCode] = useState("+91");
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");
    const [profile, setProfile] = useState({ name: "", email: "" });
    const [isNew, setIsNew] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [seconds, setSeconds] = useState(0);

    // resend countdown
    useEffect(() => {
        if (seconds <= 0) return undefined;
        const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
        return () => clearTimeout(timer);
    }, [seconds]);

    const run = async (task) => {
        setError("");
        setLoading(true);
        try {
            await task();
        } finally {
            setLoading(false);
        }
    };

    const submitMobile = (event) => {
        event.preventDefault();
        if (!/^\d{10}$/.test(mobile)) return setError("Enter a valid 10 digit mobile number");
        run(async () => {
            const [{ exists }, sent] = await Promise.all([checkMobile(mobile), sendOtp(mobile)]);
            if (!sent.ok) return setError(sent.error ?? "Could not send OTP. Try again.");
            setIsNew(!exists);
            setSeconds(RESEND_SECONDS);
            setStep("otp");
        });
    };

    const submitOtp = (event) => {
        event.preventDefault();
        if (!/^\d{6}$/.test(otp)) return setError("Enter the 6 digit OTP");
        run(async () => {
            const result = await verifyOtp(mobile, otp);
            if (!result.ok) return setError(result.error);
            if (isNew) return setStep("profile");
            onAuthenticated({ ...result.user, mobile: `${code} ${mobile}` });
            setStep("done");
        });
    };

    const submitProfile = (event) => {
        event.preventDefault();
        if (!profile.name.trim()) return setError("Enter your name");
        if (profile.email && !/^\S+@\S+\.\S+$/.test(profile.email)) return setError("Enter a valid email");
        run(async () => {
            const result = await registerUser({ mobile: `${code} ${mobile}`, ...profile });
            if (!result.ok) return setError(result.error);
            onAuthenticated(result.user);
            setStep("done");
        });
    };

    const social = (provider) =>
        run(async () => {
            const result = await socialAuth(provider);
            if (!result.ok) return setError("Could not sign in. Please try again.");
            setIsNew(false);
            onAuthenticated(result.user);
            setStep("done");
        });

    const resend = () =>
        run(async () => {
            await sendOtp(mobile);
            setOtp("");
            setSeconds(RESEND_SECONDS);
        });

    const titles = {
        mobile: ["Login or Create an account", "Enter your mobile number to continue"],
        otp: ["Verify your number", `Enter the 6 digit OTP sent to ${code} ${mobile}`],
        profile: ["Create your account", "Just one more step to finish"],
        done: [isNew ? "Account Created!" : "Login Successful!", `Welcome to ${BRAND}.`],
    };

    return (
        <>
            <div className={styles.brand}>
                <RiPlaneFill size={22} aria-hidden="true" />
                {BRAND}
            </div>

            <Dialog.Title className={styles.title}>{titles[step][0]}</Dialog.Title>
            <Dialog.Description className={styles.sub}>{titles[step][1]}</Dialog.Description>

            {step === "mobile" && (
                <>
                    <form onSubmit={submitMobile} noValidate className={styles.form}>
                        <div className={`${styles.box} ${error ? styles.invalid : ""}`}>
                            <span className={styles.code}>
                                <select value={code} onChange={(event) => setCode(event.target.value)} aria-label="Country code">
                                    {COUNTRY_CODES.map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                                <RiArrowDownSLine size={16} aria-hidden="true" />
                            </span>
                            <input
                                className={styles.input}
                                type="tel"
                                inputMode="numeric"
                                autoComplete="tel-national"
                                maxLength={10}
                                placeholder="Mobile number"
                                aria-label="Mobile number"
                                value={mobile}
                                onChange={(event) => setMobile(event.target.value.replace(/\D/g, ""))}
                                autoFocus
                            />
                        </div>
                        {error && <p className={styles.error} role="alert">{error}</p>}
                        <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={loading}>
                            {loading ? "Please wait..." : "Continue"}
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span>or continue with</span>
                    </div>
                    <div className={styles.social}>
                        <button type="button" onClick={() => social("google")} disabled={loading}>
                            <FcGoogle size={20} aria-hidden="true" /> Google
                        </button>
                        <button type="button" onClick={() => social("facebook")} disabled={loading}>
                            <FaFacebook size={20} color="#1877f2" aria-hidden="true" /> Facebook
                        </button>
                    </div>
                </>
            )}

            {step === "otp" && (
                <form onSubmit={submitOtp} noValidate className={styles.form}>
                    <input
                        className={`${styles.otp} ${error ? styles.invalid : ""}`}
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="------"
                        aria-label="OTP"
                        value={otp}
                        onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
                        autoFocus
                    />
                    {error && <p className={styles.error} role="alert">{error}</p>}
                    <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={loading}>
                        {loading ? "Verifying..." : "Verify & Continue"}
                    </button>

                    <div className={styles.row}>
                        <button type="button" className={styles.link} onClick={() => { setStep("mobile"); setOtp(""); setError(""); }}>
                            Change number
                        </button>
                        {seconds > 0 ? (
                            <span className={styles.muted}>Resend OTP in {seconds}s</span>
                        ) : (
                            <button type="button" className={styles.link} onClick={resend} disabled={loading}>
                                Resend OTP
                            </button>
                        )}
                    </div>

                    {process.env.NODE_ENV !== "production" && <p className={styles.hint}>Demo OTP: {DEMO_OTP}</p>}
                </form>
            )}

            {step === "profile" && (
                <form onSubmit={submitProfile} noValidate className={styles.form}>
                    <div className={styles.box}>
                        <input
                            className={styles.input}
                            type="text"
                            autoComplete="name"
                            placeholder="Full name"
                            aria-label="Full name"
                            value={profile.name}
                            onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                            autoFocus
                        />
                    </div>
                    <div className={styles.box}>
                        <input
                            className={styles.input}
                            type="email"
                            autoComplete="email"
                            placeholder="Email (optional)"
                            aria-label="Email"
                            value={profile.email}
                            onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                        />
                    </div>
                    {error && <p className={styles.error} role="alert">{error}</p>}
                    <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={loading}>
                        {loading ? "Please wait..." : "Create Account"}
                    </button>
                </form>
            )}

            {step === "done" && (
                <div className={styles.done} role="status">
                    <span className={styles.doneIcon}>
                        <RiCheckLine size={40} aria-hidden="true" />
                    </span>
                    <button type="button" className={`btn btn-primary ${styles.submit}`} onClick={onClose}>
                        Continue
                    </button>
                </div>
            )}

            {(step === "mobile" || step === "otp") && (
                <p className={styles.terms}>
                    By continuing you agree to our <Link href="/terms" onClick={onClose}>Terms &amp; Conditions</Link> and{" "}
                    <Link href="/privacy-policy" onClick={onClose}>Privacy Policy</Link>.
                </p>
            )}
        </>
    );
};

const AuthModal = ({ open, onOpenChange, onAuthenticated }) => (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
            <Dialog.Overlay className={styles.overlay} />
            <Dialog.Content className={styles.modal}>
                <Dialog.Close className={styles.close} aria-label="Close">
                    <RiCloseLine size={22} />
                </Dialog.Close>
                <Steps onAuthenticated={onAuthenticated} onClose={() => onOpenChange(false)} />
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root>
);

export default AuthModal;