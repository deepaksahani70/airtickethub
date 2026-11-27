// Currency / number formatting (Indian grouping: 12,34,567)

const inr = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

const num = new Intl.NumberFormat("en-IN");

// 4599 -> "₹4,599"
export const formatINR = (value) => inr.format(Math.round(Number(value) || 0));

// 1234567 -> "12,34,567"
export const formatNumberIN = (value) => num.format(Number(value) || 0);