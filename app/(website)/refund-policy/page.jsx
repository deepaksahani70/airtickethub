import LegalContent from "@/app/components/common/LegalContent/LegalContent";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import { COMPANY, refundPolicy } from "../../../lib/constants/legalContent";

export const metadata = {
    title: "Refund Policy | AirTicketHub",
    description: "When and how refunds are issued for AirTicketHub bookings.",
};

const Page = () => (
    <>
        <ResultsBanner title={refundPolicy.title} overlap={0} />
        <LegalContent page={refundPolicy} updated={COMPANY.updated} />
    </>
);

export default Page;