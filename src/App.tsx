import {
  Navbar,
  Hero,
  HorizontalLine,
  FounderAbout,
  HowIThink,
  WhySecuritySystems,
  CaseStudies,
  SecurityPractice,
  LabJournal,
  Writeups,
  AJNetworksBridge,
  FounderTimeline,
  Certifications,
  ContactMe,
  Footer,
} from "./components/main";
import ActiveSectionProvider from "./context/avtive-section-context";
import DarkModeContextProvider from "./context/dark-mode-context";

function App() {
  return (
    <div className="bg-gray-100 h-full w-full grid place-items-center dark:bg-gray-900">
      <ActiveSectionProvider>
        <DarkModeContextProvider>
          <Navbar />
          <Hero />
          <HorizontalLine />
          <FounderAbout />
          <HorizontalLine />
          <HowIThink />
          <HorizontalLine />
          <WhySecuritySystems />
          <HorizontalLine />
          <CaseStudies />
          <HorizontalLine />
          <SecurityPractice />
          <HorizontalLine />
          <LabJournal />
          <HorizontalLine />
          <Writeups />
          <HorizontalLine />
          <AJNetworksBridge />
          <HorizontalLine />
          <FounderTimeline />
          <HorizontalLine />
          <Certifications />
          <HorizontalLine />
          <ContactMe />
          <Footer />
        </DarkModeContextProvider>
      </ActiveSectionProvider>
    </div>
  );
}

export default App;
