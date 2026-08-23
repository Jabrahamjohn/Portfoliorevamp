import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActiveSectionProvider from "@/context/avtive-section-context";
import DarkModeContextProvider from "@/context/dark-mode-context";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  title: "AJ | Technology Founder & Security Analyst",
  description: "AJ's personal professional portfolio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gray-100 text-gray-950 min-h-screen dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90 transition-colors">
        <DarkModeContextProvider>
          <ActiveSectionProvider>
            <Navbar />
            <main className="w-full flex flex-col items-center">
              {children}
            </main>
            <Footer />
            <ToastContainer position="bottom-right" />
          </ActiveSectionProvider>
        </DarkModeContextProvider>
      </body>
    </html>
  );
}
