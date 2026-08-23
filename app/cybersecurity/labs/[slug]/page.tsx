import cybersecurityData from "../../../../content/cybersecurity.json";
import { notFound } from "next/navigation";
import { FaFlask, FaTerminal, FaWrench, FaLightbulb, FaGithub, FaArrowLeft } from "react-icons/fa6";
import Link from "next/link";

export async function generateStaticParams() {
  return cybersecurityData.journal.map((lab) => ({
    slug: lab.id,
  }));
}

export default async function LabPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lab = cybersecurityData.journal.find((l) => l.id === slug);

  if (!lab) {
    notFound();
  }

  return (
    <div className="pt-28 pb-16 min-h-screen">
      <main className="w-[90%] sm:w-4/5 lg:w-3/5 max-w-4xl mx-auto">
        <Link href="/cybersecurity#labs" className="inline-flex items-center gap-2 text-sm text-cyan-700 dark:text-cyan-400 hover:underline mb-8">
          <FaArrowLeft /> Back to Cybersecurity
        </Link>
        
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl flex flex-col overflow-hidden text-left">
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 mt-1">
                <FaFlask className="text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white leading-tight mb-2">
                  {lab.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                    {lab.category}
                  </span>
                  <span className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">
                    {lab.date}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 p-8 space-y-8 text-base">
            <div>
              <h2 className="font-bold text-cyan-700 dark:text-cyan-400 text-sm uppercase tracking-widest mb-2 flex items-center gap-2">
                <FaTerminal /> Environment &amp; Objective
              </h2>
              <div className="bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl p-4">
                <p className="text-gray-900 dark:text-white font-semibold mb-2">
                  Target Environment: <span className="font-mono text-cyan-600 dark:text-cyan-400">{lab.environment}</span>
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {lab.objective}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-bold text-cyan-700 dark:text-cyan-400 text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                <FaWrench /> Tools &amp; Instrumentation
              </h2>
              <div className="flex flex-wrap gap-2">
                {lab.tools.map((t) => (
                  <span
                    key={t}
                    className="text-sm font-mono px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-white/10 border border-neutral-200 dark:border-white/10 text-neutral-800 dark:text-neutral-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-bold text-cyan-700 dark:text-cyan-400 text-sm uppercase tracking-widest mb-2">
                Analysis &amp; Execution Strategy
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                {lab.analysis}
              </p>
            </div>

            <div>
              <h2 className="font-bold text-cyan-700 dark:text-cyan-400 text-sm uppercase tracking-widest mb-2">
                Security Findings &amp; Evidence
              </h2>
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-xl p-5">
                <p className="text-gray-900 dark:text-red-100 leading-relaxed mb-4">
                  {lab.findings}
                </p>
                <div className="flex items-start gap-2">
                  <span className="text-red-600 dark:text-red-400 font-semibold text-sm whitespace-nowrap">Evidence:</span>
                  <p className="text-sm text-red-800 dark:text-red-300 italic font-mono">
                    {lab.evidence}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-bold text-cyan-700 dark:text-cyan-400 text-sm uppercase tracking-widest mb-2">
                Remediation &amp; Recommendation
              </h2>
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-xl p-5">
                <p className="text-gray-900 dark:text-emerald-100 leading-relaxed">
                  {lab.recommendation}
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20">
              <h2 className="font-bold text-cyan-800 dark:text-cyan-300 text-sm uppercase tracking-widest mb-2 flex items-center gap-2">
                <FaLightbulb /> Key Practical Lessons Learned
              </h2>
              <p className="text-sm text-cyan-900 dark:text-cyan-100 font-medium leading-relaxed">
                {lab.lessonsLearned}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-8 py-5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
            <span className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
              CyberShujaa Practical Lab Series
            </span>

            {(lab as any).githubUrl && (
              <a
                href={(lab as any).githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 dark:bg-white/10 dark:hover:bg-white/20 rounded-xl transition-colors w-full sm:w-auto"
              >
                <FaGithub /> View Lab Repository
              </a>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
