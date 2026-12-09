import LegalContent from "@/app/components/common/LegalContent/LegalContent";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import { COMPANY, cancellationPolicy } from "../../../lib/constants/legalContent";

export const metadata = {
    title: "Cancellation Policy | AirTicketHub",
    description: "How to cancel flight, train and hotel bookings on AirTicketHub and what charges apply.",
};

const Page = () => (
    <>
        <ResultsBanner title={cancellationPolicy.title} overlap={0} />
        <LegalContent page={cancellationPolicy} updated={COMPANY.updated} />
    </>
);

export default Page;