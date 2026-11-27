

export const recommendedHotels = [
    {
        id: "hotel-1",
        name: "Taj Fort Aguada Resort & Spa",
        location: "Goa, Candolim",
        badge: { label: "Top Rated", tone: "green" },
        rating: 4.8,
        reviews: "3.1k",
        amenities: [
            { id: "wifi", label: "Free WiFi" },
            { id: "pool", label: "Swimming Pool" },
        ],
        breakfast: true,
        price: 8999,
        image: "/images/hotels/goa-hotel.jpg",
    },
    {
        id: "hotel-2",
        name: "The Oberoi New Delhi",
        location: "New Delhi, Connaught Place",
        badge: { label: "Best Value", tone: "blue" },
        rating: 4.7,
        reviews: "3.6k",
        amenities: [
            { id: "wifi", label: "Free WiFi" },
            { id: "spa", label: "Spa & Wellness" },
        ],
        breakfast: true,
        price: 12499,
        image: "/images/hotels/jaipur-hotel.jpg",
    },
    {
        id: "hotel-3",
        name: "ITC Grand Central",
        location: "Mumbai, Parel",
        badge: { label: "Popular", tone: "orange" },
        rating: 4.6,
        reviews: "4.2k",
        amenities: [
            { id: "wifi", label: "Free WiFi" },
            { id: "gym", label: "Fitness Center" },
        ],
        breakfast: true,
        price: 10999,
        image: "/images/hotels/goa-hotel.jpg",
    },
    {
        id: "hotel-4",
        name: "Rambagh Palace",
        location: "Jaipur, Bhawani Singh Road",
        badge: { label: "Luxury", tone: "purple" },
        rating: 4.8,
        reviews: "1.9k",
        amenities: [
            { id: "wifi", label: "Free WiFi" },
            { id: "pool", label: "Outdoor Pool" },
        ],
        breakfast: true,
        price: 18999,
        image: "/images/hotels/jaipur-hotel.jpg",
    },
].map((hotel) => ({ ...hotel, href: `/hotels/${hotel.id}` }));

