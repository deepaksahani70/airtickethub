
export const services = [
    {
        id: "flights",
        title: "Flights",
        lines: [
            "Domestic & International",
            "Best fares, top airlines"
        ],
        href: "/flights",
        image: "/images/flights/flight-card2.webp",
        color: "var(--primary)",
    },
    {
        id: "hotels",
        title: "Hotels",
        lines: [
            "From budget to luxury",
            "Stay your way"
        ],
        href: "/hotels",
        image: "/images/hotels/hotel-card.jpg",
        color: "#4338ca",
    },
    {
        id: "trains",
        title: "Trains",
        lines: [
            "All major routes",
            "Fast & hassle-free"
        ],
        href: "/trains",
        image: "/images/trains/train-card.jpg",
        color: "var(--success)",
    },
];

export const whyChooseUs = {
    title: "Why Book With Us?",
    subtitle: "We make your travel simple, safe and memorable.",
    features: [
        {
            id: "price", title: "Best Price Guarantee", text: "Get the lowest fares"
        },
        {
            id: "secure", title: "Secure Payments", text: "100% safe & encrypted"
        },
        {
            id: "support", title: "24/7 Support", text: "We're here for you"
        },
        {
            id: "cancel", title: "Easy Cancellation", text: "Flexible booking options"
        },
        {
            id: "trust", title: "Trusted by Millions", text: "4.8/5 customer rating"
        },
    ],
    photos: [
        "/images/destinations/beach.jpg",
        "/images/destinations/beach.jpg",
    ],
};

export const destinations = [
    {
        id: "dubai", name: "Dubai", country: "UAE", price: 18999, image: "/images/destinations/dubai.webp", href: "/flights"
    },
    {
        id: "bali", name: "Bali", country: "Indonesia", price: 24999, image: "/images/destinations/beach.jpg", href: "/flights"
    },
    {
        id: "singapore", name: "Singapore", country: "Singapore", price: 19999, image: "/images/destinations/singapore.webp", href: "/flights"
    },
    {
        id: "goa", name: "Goa", country: "India", price: 8999, image: "/images/destinations/goa.webp", href: "/flights"
    },
    {
        id: "london", name: "London", country: "UK", price: 42999, image: "/images/destinations/london.jpg", href: "/flights"
    },
];

export const offers = [
    {
        id: "flight-deals",
        tone: "blue",
        tag: "Flight Deals",
        title: "Up to 40% Off",
        text: "On Domestic & International Flights",
        cta: "Explore Flights",
        href: "/flights",
        image: "/images/flights/flight-card.webp",
    },
    {
        id: "hotel-special",
        tone: "orange",
        tag: "Hotel Special",
        title: "Stay More, Save More",
        text: "Up to 60% Off on Hotels",
        cta: "Explore Hotels",
        href: "/hotels",
        image: "/images/hotels/hotel-card.jpg",
    },
];
