import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import HorizontalLine from "@/components/HorizontalLine";
import ContactMe from "@/components/ContactMe";

export const metadata = {
  title: "Engineering | AJ",
  description: "AJ's software engineering projects and skills.",
};

export default function EngineeringPage() {
  return (
    <>
      <div className="pt-28"></div>
      <Skills />
      <HorizontalLine />
      <Projects />
      <HorizontalLine />
      <ContactMe />
    </>
  );
}
