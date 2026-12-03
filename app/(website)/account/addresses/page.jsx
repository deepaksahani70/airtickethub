// 

import AccountShell from "@/app/components/account/AccountShell/AccountShell";
import SavedItems from "@/app/components/account/SavedItems/SavedItems";
export const metadata = { title: "Saved Addresses | AirTicketHub", robots: { index: false } };

const Page = () => (
    <AccountShell>
        <SavedItems />
    </AccountShell>
);

export default Page;