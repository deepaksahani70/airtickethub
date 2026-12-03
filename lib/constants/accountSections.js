/*
  Config for the account pages (edit labels / fields / FAQ here).
  ADDRESSES -> fields and texts of the Saved Addresses page.
  SUPPORT -> contact details + FAQ + request topics (PLACEHOLDER numbers - put your own).
*/

const required = (value) => (String(value ?? "").trim() ? "" : "This field is required");

export const ADDRESSES = {
    title: "Saved Addresses",
    addLabel: "Add Address",
    empty: { title: "No saved addresses", text: "Add your home or office address for invoices and GST details." },
    fields: [
        { name: "label", label: "Address type", type: "select", options: ["Home", "Office", "Other"], validate: required },
        { name: "line1", label: "Address line 1", validate: required },
        { name: "line2", label: "Address line 2 (optional)" },
        { name: "city", label: "City", validate: required },
        { name: "state", label: "State", validate: required },
        { name: "pincode", label: "Pincode", inputMode: "numeric", maxLength: 6, validate: (v) => (/^\d{6}$/.test(v ?? "") ? "" : "Enter a 6 digit pincode") },
    ],
    summary: (item) => ({
        title: item.line1,
        chip: item.label,
        lines: [item.line2, `${item.city}, ${item.state} - ${item.pincode}`].filter(Boolean),
    }),
};

export const SUPPORT = {
    contacts: [
        { icon: "phone", title: "Call us", text: "1800-000-0000 (toll free, 24x7)", href: "tel:18000000000" },
        { icon: "mail", title: "Email us", text: "support@airtickethub.com", href: "mailto:support@airtickethub.com" },
    ],
    topics: ["Flights", "Hotels", "Trains", "Payments & refunds", "Cancellations", "My account", "Other"],
    faqs: [
        { title: "How do I download my e-ticket or hotel voucher?", content: "Go to My Bookings, open the booking and tap Download E-Ticket or Download Voucher." },
        { title: "How long does a refund take?", content: "After a cancellation is confirmed, refunds reach your original payment method in 5 to 7 working days." },
        { title: "Can I change the date of my booking?", content: "Flights and hotels can be changed from My Bookings if the fare rules allow it. Train tickets follow railway rules." },
        { title: "My payment failed but money was deducted", content: "Do not worry. The amount is returned automatically within 5 to 7 working days. Share your booking ID with us if it takes longer." },
        { title: "How do I update my mobile number or email?", content: "Open My Profile and tap Edit Profile to change your email. To change the mobile number, contact support." },
    ],
};