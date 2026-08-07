import {
  AboutMe,
  Certifications,
  ContactMe,
  Footer,
  Hero,
  HorizontalLine,
  Navbar,
  Projects,
  SecurityLabs,
  Skills,
  Writeups,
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
          <AboutMe />
          <HorizontalLine />
          <Skills />
          <HorizontalLine />
          <Projects />
          <HorizontalLine />
          <SecurityLabs />
          <HorizontalLine />
          <Writeups />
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
