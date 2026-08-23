import FounderTimeline from "@/components/FounderTimeline";
import ContactMe from "@/components/ContactMe";
import HorizontalLine from "@/components/HorizontalLine";
import { FaDownload, FaFilePdf } from "react-icons/fa6";

export const metadata = {
  title: "Curriculum Vitae | AJ",
  description: "AJ's professional experience and curriculum vitae.",
};

export default function CvPage() {
  const cvPath = "/Abraham John Resume_CV.pdf";

  return (
    <>
      <div className="pt-28 pb-10">
        <main className="w-[90%] sm:w-4/5 lg:w-[70%] max-w-5xl mx-auto flex flex-col gap-10">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Curriculum Vitae</h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              A comprehensive overview of my professional experience, education, and technical competencies.
            </p>
            <a
              href={cvPath}
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-cyan-700 hover:bg-cyan-800 rounded-full transition-all shadow-lg shadow-cyan-700/20"
            >
              <FaDownload /> Download Full CV (PDF)
            </a>
          </div>

          {/* PDF Viewer */}
          <div className="w-full h-[800px] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-xl bg-neutral-100 dark:bg-neutral-900 hidden md:block">
            <object
              data={cvPath}
              type="application/pdf"
              className="w-full h-full"
            >
              <div className="flex flex-col items-center justify-center h-full text-center p-10">
                <FaFilePdf className="text-4xl text-neutral-400 mb-4" />
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  Your browser does not support inline PDF viewing.
                </p>
                <a
                  href={cvPath}
                  className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-semibold"
                >
                  Download PDF
                </a>
              </div>
            </object>
          </div>
        </main>
      </div>
      
      <HorizontalLine />
      <FounderTimeline />
      <HorizontalLine />
      <ContactMe />
    </>
  );
}
