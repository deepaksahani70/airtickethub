"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
    RiCalendarLine,
    RiHotelLine,
    RiLoginBoxLine,
    RiLogoutBoxLine,
    RiMapPin2Line,
    RiMapPinLine,
    RiSearchLine,
    RiUserLine,
} from "react-icons/ri";
import Button from "../common/Button";
import RoomGuestSelector, { DEFAULT_GUESTS } from "../common/RoomGuestSelector";
import destinationList from "../../../lib/constants/hotelDestinations.json";
import { fromISODate, startOfToday, toISODate } from "../../../lib/utils/dateHelpers";
import HotelDatePicker from "./HotelDatePicker";
import HotelLocationSearch from "./HotelLocationSearch";
import styles from "./HotelSearchForm.module.css";

const addDays = (date, days) => {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
};

// true only in the browser -> avoids a server/client date mismatch on first render
const subscribe = () => () => { };
const useIsClient = () =>
    useSyncExternalStore(subscribe, () => true, () => false);

// city name -> destination object (from the dummy list, or a custom one for any other city)
const findDestination = (city) => {
    if (!city) return null;
    const text = city.trim().toLowerCase();
    return (
        destinationList.find((item) => item.type === "city" && (item.city.toLowerCase() === text || item.name.toLowerCase() === text)) ?? {
            id: `c-${text.replace(/\s+/g, "-")}`,
            type: "city",
            name: city,
            city,
            subtitle: "India",
        }
    );
};

// Fields: Destination, Check-in, Check-out, Guests & Rooms (no trip tabs)
// initial (optional, used on /hotels/search to prefill):
//   { city: "Goa", checkin: "2026-11-20", checkout: "2026-11-22", rooms: 1, adults: 2, children: 0 }
// Pass plain strings/numbers (not Date objects) - this component runs on the client.
const HotelSearchForm = ({ initial }) => {
    const router = useRouter();

    const [destination, setDestination] = useState(() => findDestination(initial?.city));
    const [checkInDate, setCheckInDate] = useState(() => (initial?.checkin ? fromISODate(initial.checkin) : null));
    const [checkOutDate, setCheckOutDate] = useState(() => (initial?.checkout ? fromISODate(initial.checkout) : null));
    const [guests, setGuests] = useState(() =>
        initial ? { rooms: initial.rooms ?? 1, adults: initial.adults ?? 2, children: initial.children ?? 0 } : DEFAULT_GUESTS
    );
    const [error, setError] = useState("");

    const destinationRef = useRef(null);
    const checkInRef = useRef(null);
    const checkOutRef = useRef(null);
    const guestsRef = useRef(null);
    const searchRef = useRef(null);

    const isClient = useIsClient();
    const today = useMemo(() => (isClient ? startOfToday() : null), [isClient]);

    // defaults: check-in today, check-out the next day
    const checkIn = checkInDate ?? today;
    const checkOut = checkOutDate ?? (checkIn ? addDays(checkIn, 1) : null);

    /* ---------- auto focus: Destination > Check-in > Check-out > Guests & Rooms > Search ---------- */

    const handleDestination = (item) => {
        setDestination(item);
        setError("");
        checkInRef.current?.open();
    };

    const handleCheckIn = (date) => {
        setCheckInDate(date);
        setError("");
        // check-out must stay after check-in
        if (checkOutDate && checkOutDate <= date) setCheckOutDate(null);
        checkOutRef.current?.open();
    };

    const handleCheckOut = (date) => {
        setCheckOutDate(date);
        setError("");
        guestsRef.current?.open();
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        if (!destination) {
            setError("Please select a city, area or hotel.");
            destinationRef.current?.focus();
            return;
        }
        if (!checkIn || !checkOut || checkOut <= checkIn) {
            setError("Check-out must be after check-in.");
            return;
        }

        const params = new URLSearchParams({
            city: destination.city,
            checkin: toISODate(checkIn),
            checkout: toISODate(checkOut),
            rooms: String(guests.rooms),
            adults: String(guests.adults),
            children: String(guests.children),
        });
        if (destination.type === "hotel") params.set("hotel", destination.id);

        router.push(`/hotels/search?${params.toString()}`);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.row}>
                <HotelLocationSearch
                    ref={destinationRef}
                    id="hotel-destination"
                    label="Destination"
                    labelIcon={<RiMapPin2Line />}
                    icon={<RiMapPinLine />}
                    value={destination}
                    onSelect={handleDestination}
                />

                <HotelDatePicker
                    ref={checkInRef}
                    id="hotel-checkin"
                    label="Check-in"
                    labelIcon={<RiLoginBoxLine />}
                    icon={<RiCalendarLine />}
                    value={checkIn}
                    minDate={today}
                    rangeStart={checkIn}
                    rangeEnd={checkOut}
                    onChange={handleCheckIn}
                />

                <HotelDatePicker
                    ref={checkOutRef}
                    id="hotel-checkout"
                    label="Check-out"
                    labelIcon={<RiLogoutBoxLine />}
                    icon={<RiCalendarLine />}
                    value={checkOut}
                    minDate={checkIn ? addDays(checkIn, 1) : today}
                    rangeStart={checkIn}
                    rangeEnd={checkOut}
                    align="right"
                    onChange={handleCheckOut}
                />

                <RoomGuestSelector
                    ref={guestsRef}
                    label="Guests & Rooms"
                    labelIcon={<RiHotelLine />}
                    icon={<RiUserLine />}
                    value={guests}
                    onChange={setGuests}
                    onDone={() => searchRef.current?.focus()}
                />

                <div className={styles.submit}>
                    <Button
                        ref={searchRef}
                        type="submit"
                        variant="orange"
                        size="large"
                        fullWidth
                        icon={<RiSearchLine />}
                        iconPosition="left"
                    >
                        Search Hotels
                    </Button>
                </div>
            </div>

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}
        </form>
    );
};

export default HotelSearchForm;
