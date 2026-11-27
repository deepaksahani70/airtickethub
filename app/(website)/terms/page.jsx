import LegalContent from "@/app/components/common/LegalContent/LegalContent";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import { COMPANY, terms } from "../../../lib/constants/legalContent";

export const metadata = {
    title: "Terms & Conditions | AirTicketHub",
    description: "Terms of use for booking flights, trains and hotels on AirTicketHub.",
};

const TermsPage = () => (
    <>
        <ResultsBanner title={terms.title} overlap={0} />
        <LegalContent page={terms} updated={COMPANY.updated} />
    </>
);

export default TermsPage;
