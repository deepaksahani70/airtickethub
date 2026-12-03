
import AccountShell from "@/app/components/account/AccountShell/AccountShell";
import ProfileView from "@/app/components/account/ProfileView/ProfileView";

export const metadata = { title: "My Profile | AirTicketHub", robots: { index: false } };

const Page = () => (
    <AccountShell>
        <ProfileView />
    </AccountShell>
);

export default Page;