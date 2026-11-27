
// DUMMY DATA for the /hotels page - replace with API data later.
import {
    RiBuilding2Line,
    RiHome4Line,
    RiHomeHeartLine,
    RiMapPinLine,
    RiPlantLine,
    RiVipCrownLine,
    RiWalletLine,
} from "react-icons/ri";

export const hotelCategories = [
    { id: "top", label: "Top Destinations", tone: "blue", href: "/hotels/search?type=top", icon: RiMapPinLine },
    { id: "luxury", label: "Luxury Hotels", tone: "purple", href: "/hotels/search?type=luxury", icon: RiVipCrownLine },
    { id: "budget", label: "Budget Stays", tone: "green", href: "/hotels/search?type=budget", icon: RiWalletLine },
    { id: "homestay", label: "Homestays", tone: "violet", href: "/hotels/search?type=homestay", icon: RiHome4Line },
    { id: "resort", label: "Resorts", tone: "mint", href: "/hotels/search?type=resort", icon: RiPlantLine },
    { id: "apartment", label: "Apartments", tone: "sky", href: "/hotels/search?type=apartment", icon: RiBuilding2Line },
    { id: "guesthouse", label: "Guest Houses", tone: "red", href: "/hotels/search?type=guesthouse", icon: RiHomeHeartLine },
];
