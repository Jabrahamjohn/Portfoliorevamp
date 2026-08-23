import cybersecurityData from "../../../../content/cybersecurity.json";
import { notFound } from "next/navigation";
import { FaShieldHalved, FaArrowLeft, FaFileLines, FaTerminal } from "react-icons/fa6";
import Link from "next/link";
import WriteupRenderer from "./WriteupRenderer";
import WriteupSidebar from "./WriteupSidebar";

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
    <div className="w-full pt-24 sm:pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 print:hidden">
          <Link
            href="/cybersecurity#writeups"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
          >
            <FaArrowLeft /> Back to Cybersecurity Hub
          </Link>
        </div>

        {/* Executive Header Banner Card */}
        <header className="mb-8 rounded-2xl bg-gradient-to-br from-white via-cyan-50/20 to-neutral-50 dark:from-neutral-900 dark:via-cyan-950/20 dark:to-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 sm:p-10 shadow-xl">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                <FaShieldHalved className="text-xs" /> {writeup.category}
              </span>
              <span className="text-xs font-mono font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-full">
                Published: {writeup.date}
              </span>
              {(writeup as any).relatedProject && (
                <span className="text-xs font-mono font-medium text-neutral-700 dark:text-neutral-300 bg-neutral-200/60 dark:bg-neutral-800/80 px-3 py-1 rounded-full">
                  Target: {(writeup as any).relatedProject}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white leading-tight tracking-tight">
              {writeup.title}
            </h1>

            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed max-w-4xl">
              {writeup.summary}
            </p>
          </div>
        </header>

        {/* Main Grid: 2-Column Desktop Layout / 1-Column Mobile Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Command Deck / Sidebar (lg: 4 cols) */}
          <div className="lg:col-span-4 w-full">
            <WriteupSidebar writeup={writeup as any} />
          </div>

          {/* Column 2: Modular Section Cards (lg: 8 cols) */}
          <main className="lg:col-span-8 w-full min-w-0 space-y-8">
            <WriteupRenderer sections={writeup.sections} />

            {/* Tools & Artifact Footer Card */}
            {writeup.tools && writeup.tools.length > 0 && (
              <div className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 shadow-xl">
                <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 mb-4 flex items-center gap-2">
                  <FaTerminal className="text-xs" /> Tools &amp; Instrumentation Used in Investigation
                </h3>
                <div className="flex gap-2 flex-wrap">
                  {writeup.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 text-neutral-800 dark:text-neutral-200 font-mono text-xs font-semibold rounded-lg px-3 py-1.5"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
