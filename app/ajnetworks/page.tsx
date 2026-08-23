import AJNetworksBridge from "@/components/AJNetworksBridge";
import FounderAbout from "@/components/FounderAbout";
import HowIThink from "@/components/HowIThink";
import WhySecuritySystems from "@/components/WhySecuritySystems";
import CaseStudies from "@/components/CaseStudies";
import HorizontalLine from "@/components/HorizontalLine";
import ContactMe from "@/components/ContactMe";

export const metadata = {
  title: "AJNETWORKS | AJ",
  description: "AJNETWORKS methodology and case studies.",
};

export default function AJNetworksPage() {
  return (
    <>
      <div className="pt-28"></div>
      <FounderAbout />
      <HorizontalLine />
      <HowIThink />
      <HorizontalLine />
      <WhySecuritySystems />
      <HorizontalLine />
      <AJNetworksBridge />
      <HorizontalLine />
      <CaseStudies />
      <HorizontalLine />
      <ContactMe />
    </>
  );
}
