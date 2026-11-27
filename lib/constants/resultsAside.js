/*
  Right-side offer boxes of the result pages (DUMMY content, edit freely).
  Block types: "guarantee" | "promo" | "benefits" | "checklist"  (see ResultsAside.jsx)
  Icon names: shield price support flash payment refund train hotel plane map like
*/

// import { dummyImage } from "../utils/dummyImage";

const whyBook = {
    type: "benefits",
    title: "Why Book With Us",
    items: [
        { icon: "price", title: "Best price guaranteed", text: "Lowest fares, no hidden charges" },
        { icon: "support", title: "24x7 customer support", text: "We are always here to help" },
        { icon: "payment", title: "Secure payments", text: "100% safe and encrypted" },
        { icon: "refund", title: "Easy cancellation", text: "Quick refunds, simple process" },
    ],
};

export const flightAside = [
    {
        type: "guarantee",
        title: "Best Price Guarantee",
        text: "Find a lower fare elsewhere and we will match it.",
    },
    {
        type: "promo",
        tone: "orange",
        title: "Book Early, Save More",
        text: "Get up to 25% off on flights booked 15+ days ahead.",
        cta: { label: "View Offers", href: "/offers" },
    },
    whyBook,
    {
        type: "promo",
        tone: "blue",
        // image: dummyImage("dream-destinations", 400, 300),
        title: "Dream Destinations",
        text: "Explore international trips from just Rs 12,999.",
        cta: { label: "Explore", href: "/flights" },
    },
];

export const hotelAside = [
    {
        type: "promo",
        tone: "teal",
        // image: dummyImage("hotel-promo", 400, 300),
        title: "Stay More, Save More",
        text: "Flat 20% off on hotel bookings with free cancellation.",
        cta: { label: "View Offers", href: "/offers" },
    },
    whyBook,
];

export const trainAside = [
    {
        type: "promo",
        tone: "blue",
        // image: dummyImage("train-promo", 400, 300),
        title: "Travel Smart By Train",
        text: "Comfortable, affordable and on time across India.",
        cta: { label: "Plan Journey", href: "/trains" },
    },
    {
        type: "checklist",
        title: "Train Benefits",
        items: ["Instant booking confirmation", "Live seat availability", "Easy cancellation and refunds", "Tatkal and Premium Tatkal quotas", "24x7 support"],
    },
];
