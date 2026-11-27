/*
  AUTH SERVICE (dummy, mobile + OTP). Replace each body with your real API call, keep the return shapes.

    checkMobile(mobile)              -> { exists: boolean }
    sendOtp(mobile)                  -> { ok: true } | { ok: false, error }
    verifyOtp(mobile, otp)           -> { ok: true, user?: { name, mobile } } | { ok: false, error }
    registerUser({ mobile, name, email }) -> { ok: true, user: { name, mobile, email } } | { ok: false, error }
    socialAuth("google" | "facebook") -> { ok: true, user }

  DEMO RULES: OTP is always 123456. A mobile number ending in an EVEN digit is an existing user,
  an ODD digit is a new user (so you can test both flows).
*/

const wait = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

export const DEMO_OTP = "123456";

export async function checkMobile(mobile) {
  await wait(400);
  return { exists: Number(mobile.slice(-1)) % 2 === 0 };
}

export async function sendOtp() {
  await wait(500);
  return { ok: true };
}

export async function verifyOtp(mobile, otp) {
  await wait(500);
  if (otp !== DEMO_OTP) return { ok: false, error: "Wrong OTP. Please try again." };
  return { ok: true, user: { name: "Traveller", mobile } };
}

export async function registerUser({ mobile, name, email }) {
  await wait(600);
  return { ok: true, user: { name, mobile, email } };
}

export async function socialAuth(provider) {
  await wait(500);
  return { ok: true, user: { name: provider === "google" ? "Google User" : "Facebook User", mobile: "" } };
}