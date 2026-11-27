const createDestinations = (items, type) => {
    return items.map((item) => ({
        ...item,
        href: `/${type}/search?city=${encodeURIComponent(item.name)}`,
    }))
};

export const hotelDestinations = createDestinations(
    [
        { id: "goa", name: "Goa", count: "560+", image: "/images/hotels/goa-hotel.jpg", alt: "" },
        { id: "delhi", name: "New Delhi", count: "1,200+", image: "/images/hotels/delhi-hotel.jpg", alt: "" },
        { id: "mumbai", name: "Mumbai", count: "980+", image: "/images/hotels/goa-hotel.jpg", alt: "" },
        { id: "bangalore", name: "Bangalore", count: "760+", image: "/images/hotels/bangalore-hotels.jpg", alt: "" },
        { id: "jaipur", name: "Jaipur", count: "520+", image: "/images/hotels/jaipur-hotel.jpg", alt: "" },
    ]
);
export const trainDestinations = createDestinations(
    [
        {
            id: "delhi",
            name: "New Delhi",
            count: "120+",
            image: "/images/trains/delhi.jpg",
            alt: ""
        },
        {
            id: "mumbai",
            name: "Mumbai",
            count: "90+",
            image: "/images/trains/mumbai.jpg",
            alt: ""
        },
    ],
    "trains"
);

export const flightDestinations = createDestinations(
    [
        {
            id: "goa",
            name: "Goa",
            count: "80+",
            image: "/images/flights/goa.jpg",
            alt: ""
        },
        {
            id: "delhi",
            name: "New Delhi",
            count: "150+",
            image: "/images/flights/delhi.jpg",
            alt: ""
        },
    ],
    "flights"
);