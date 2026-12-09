"use client";

import { useState } from "react";
import { RiHotelBedLine } from "react-icons/ri";
import ChoiceCards from "../../details/ChoiceCards/ChoiceCards";
import DetailLayout from "../../details/DetailLayout/DetailLayout";
import DetailSection from "../../details/DetailSection/DetailSection";
import PriceSummary from "../../details/PriceSummary/PriceSummary";
import { hotelPrice } from "../../../../lib/utils/fareCalc";

/*
  Client part of the hotel details page: choose a room type -> price updates live.
    details    from getHotelById()
    before     server-rendered top content (gallery, name, description ...)
    children   server-rendered sections below the rooms (amenities, policies ...)
*/
const HotelBooking = ({ details, before, children }) => {
    const { hotel, rooms, params } = details;
    const [roomId, setRoomId] = useState(rooms[0].id);
    const room = rooms.find((item) => item.id === roomId);
    const price = hotelPrice({ roomPrice: room.price, nights: hotel.nights, rooms: params.rooms, originalPrice: room.originalPrice });
    const bookingQuery = new URLSearchParams({
        type: "hotel",
        id: hotel.id,
        room: room.id,
        checkin: params.checkin,
        checkout: params.checkout,
        rooms: String(params.rooms),
        adults: String(params.adults),
        children: String(params.children),
    });

    const guests = params.adults + params.children;

    return (
        <DetailLayout
            aside={
                <PriceSummary
                    title="Price Summary"
                    top={
                        <>
                            <strong>{room.name}</strong>
                            <br />
                            {params.checkin} to {params.checkout} - {hotel.nights} night{hotel.nights > 1 ? "s" : ""}
                            <br />
                            {params.rooms} room{params.rooms > 1 ? "s" : ""}, {guests} guest{guests > 1 ? "s" : ""}
                        </>
                    }
                    rows={price.rows}
                    total={{ label: "Total payable", value: price.total }}
                    cta={{ label: "Book Now", href: `/booking?${bookingQuery.toString()}` }}
                    footnote={price.saved ? `You are saving Rs ${price.saved.toLocaleString("en-IN")} on this stay` : hotel.freeCancellation ? "Free cancellation available" : "Non-refundable rate"}
                />
            }
        >
            {before}
            <DetailSection title="Choose Your Room" icon={RiHotelBedLine} id="rooms">
                <ChoiceCards
                    name="hotel-room"
                    value={roomId}
                    onChange={setRoomId}
                    options={rooms.map((item) => ({
                        id: item.id,
                        title: item.name,
                        subtitle: `${item.size} - ${item.beds} - Sleeps ${item.sleeps}`,
                        lines: item.includes,
                        price: item.price,
                        priceNote: "per night",
                    }))}
                />
            </DetailSection>
            {children}
        </DetailLayout>
    );
};
export default HotelBooking;
