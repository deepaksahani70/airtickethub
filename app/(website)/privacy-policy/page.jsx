import LegalContent from "@/app/components/common/LegalContent/LegalContent";
import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import { COMPANY, privacyPolicy } from "../../../lib/constants/legalContent";

export const metadata = {
    title: "Privacy Policy | AirTicketHub",
    description: "How AirTicketHub collects, uses and protects your personal information.",
};

const PrivacyPolicyPage = () => (
    <>
        <ResultsBanner title={privacyPolicy.title} overlap={0} />
        <LegalContent page={privacyPolicy} updated={COMPANY.updated} />
    </>
);

export default PrivacyPolicyPage;
