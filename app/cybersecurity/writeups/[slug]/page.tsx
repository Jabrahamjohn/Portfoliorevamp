import cybersecurityData from "../../../../content/cybersecurity.json";
import { notFound } from "next/navigation";
import { FaShieldHalved, FaDownload, FaArrowLeft } from "react-icons/fa6";
import Link from "next/link";
import WriteupRenderer from "./WriteupRenderer";

export async function generateStaticParams() {
  return cybersecurityData.writeups.map((writeup) => ({
    slug: writeup.id,
  }));
}

export default async function WriteupPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const writeup = cybersecurityData.writeups.find((w) => w.id === slug);

  if (!writeup) {
    notFound();
  }

  return (
    <div className="w-full pt-28 pb-16 min-h-screen">
      <main className="w-[90%] sm:w-4/5 lg:w-3/5 max-w-4xl mx-auto min-w-0">
        <Link href="/cybersecurity#writeups" className="inline-flex items-center gap-2 text-sm text-cyan-700 dark:text-cyan-400 hover:underline mb-8">
          <FaArrowLeft /> Back to Cybersecurity
        </Link>
        
        <article className="w-full min-w-0 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl flex flex-col overflow-hidden text-left">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-50 to-cyan-50/50 dark:from-gray-900 dark:to-cyan-950/30 px-8 py-8 border-b border-cyan-100 dark:border-cyan-900/30">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-1">
                  <FaShieldHalved className="text-2xl" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight mb-3">
                    {writeup.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                      {writeup.category}
                    </span>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">
                      {writeup.date}
                    </span>
                  </div>
                </div>
              </div>
              {(writeup as any).pdfUrl && (
                <a
                  href={(writeup as any).pdfUrl}
                  download
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold rounded-xl transition-colors flex-shrink-0 shadow-lg shadow-cyan-600/20"
                  title="Download Report PDF"
                >
                  <FaDownload />
                  <span>Download Report</span>
                </a>
              )}
            </div>
            <p className="mt-6 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              {writeup.summary}
            </p>
          </div>

          {/* Sections */}
          <div className="flex-1 p-8">
            <WriteupRenderer sections={writeup.sections} />
          </div>

          {/* Footer (Tools) */}
          <div className="px-8 py-6 bg-neutral-50 dark:bg-neutral-900/50 border-t border-neutral-200 dark:border-neutral-800">
            <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 mb-3">
              Tools &amp; Technologies
            </h3>
            <div className="flex gap-2 flex-wrap">
              {writeup.tools.map((tool, i) => (
                <span
                  key={i}
                  className="bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-mono text-sm rounded-lg px-3 py-1.5"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
