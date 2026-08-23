import SecurityPractice from "@/components/SecurityPractice";
import SecurityLabs from "@/components/SecurityLabs";
import LabJournal from "@/components/LabJournal";
import Writeups from "@/components/Writeups";
import HorizontalLine from "@/components/HorizontalLine";
import ContactMe from "@/components/ContactMe";

export const metadata = {
  title: "Cybersecurity | AJ",
  description: "AJ's cybersecurity portfolio, labs, and writeups.",
};

export default function CybersecurityPage() {
  return (
    <>
      <div className="pt-28"></div>
      <SecurityPractice />
      <HorizontalLine />
      <LabJournal />
      <HorizontalLine />
      <Writeups />
      <HorizontalLine />
      <ContactMe />
    </>
  );
}
