
import AccountShell from "@/app/components/account/AccountShell/AccountShell";
import SupportView from "@/app/components/account/SupportView/SupportView";

export const metadata = { title: "Support | AirTicketHub", robots: { index: false } };

const Page = () => (
    <AccountShell>
        <SupportView />
    </AccountShell>
);

export default Page;