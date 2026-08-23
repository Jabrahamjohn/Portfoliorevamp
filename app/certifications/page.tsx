import Certifications from "@/components/Certifications";
import FounderTimeline from "@/components/FounderTimeline";
import HorizontalLine from "@/components/HorizontalLine";
import ContactMe from "@/components/ContactMe";

export const metadata = {
  title: "Certifications | AJ",
  description: "AJ's certifications and timeline.",
};

export default function CertificationsPage() {
  return (
    <>
      <div className="pt-28"></div>
      <Certifications />
      <HorizontalLine />
      <FounderTimeline />
      <HorizontalLine />
      <ContactMe />
    </>
  );
}
