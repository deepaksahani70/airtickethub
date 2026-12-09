import ResultsBanner from "@/app/components/search/ResultsBanner/ResultsBanner";
import SupportView from "@/app/components/account/SupportView/SupportView";

export const metadata = {
    title: "Help Center | AirTicketHub",
    description: "Find answers, call or email us, or raise a request. We are here to help you 24x7.",
};

// Same contact cards, FAQ and request form as My Account > Support (texts: lib/constants/accountSections.js)
const HelpPage = () => (
    <>
        <ResultsBanner title="Help Center" meta={["We are here to help you 24x7"]} image="/images/banner-img.png" overlap={0} />
        <div className="container" style={{ paddingBlock: "var(--space-8) var(--space-14)" }}>
            <SupportView />
        </div>
    </>
);

export default HelpPage;