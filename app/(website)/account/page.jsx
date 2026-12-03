import AccountShell from "@/app/components/account/AccountShell/AccountShell";
import BookingsList from "@/app/components/account/BookingsList/BookingsList";
import { getMyBookings } from "../../../lib/services/bookingService";

export const metadata = { title: "My Account | AirTicketHub", robots: { index: false } };

// My Bookings. AccountShell = banner + login check + sidebar (same on every account page)
const AccountPage = async () => {
    const bookings = await getMyBookings(); // API later: only bookingService changes
    return (
        <AccountShell>
            <BookingsList bookings={bookings} />
        </AccountShell>
    );
};

export default AccountPage;