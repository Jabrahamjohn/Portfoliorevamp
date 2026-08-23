"use client";

import React, { useState, useMemo } from "react";
import {
  FaCopy,
  FaCheck,
  FaTerminal,
  FaCircleInfo,
  FaTriangleExclamation,
  FaClock,
  FaShieldHalved,
  FaFilter,
  FaFileCode,
  FaBan,
  FaServer,
  FaKey,
  FaFolderOpen,
} from "react-icons/fa6";
import { generateSectionId } from "./WriteupSidebar";

interface Section {
  heading: string;
  content: string;
}

interface WriteupRendererProps {
  sections: Section[];
}

// ----------------------------------------------------------------------
// Copyable Code Block Component
// ----------------------------------------------------------------------
export function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      // Fallback
    }
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-neutral-700/60 bg-neutral-950 text-neutral-100 shadow-md w-full max-w-full min-w-0">
      <div className="flex items-center justify-between px-4 py-2 bg-neutral-900 border-b border-neutral-800 text-xs font-mono text-neutral-400">
        <span className="flex items-center gap-2 text-cyan-400 font-semibold">
          <FaTerminal className="text-xs" /> {language ? language.toUpperCase() : "SHELL"}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors text-xs print:hidden"
          title="Copy command to clipboard"
          aria-label="Copy code block to clipboard"
        >
          {copied ? (
            <>
              <FaCheck className="text-green-400 text-xs" />
              <span className="text-green-400 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <FaCopy className="text-xs" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed text-cyan-200/90 whitespace-pre w-full max-w-full">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ----------------------------------------------------------------------
// Responsive Markdown Table Component
// ----------------------------------------------------------------------
export function MarkdownTable({ lines }: { lines: string[] }) {
  const parseRow = (row: string) => {
    return row
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
  };

  const headers = parseRow(lines[0]);
  const rows = lines.slice(2).map(parseRow);

  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm w-full max-w-full min-w-0 bg-white dark:bg-neutral-900/60">
      <table className="w-full text-left text-xs sm:text-sm border-collapse">
        <thead className="bg-neutral-100 dark:bg-neutral-800/80 text-neutral-900 dark:text-neutral-200 font-semibold border-b border-neutral-200 dark:border-neutral-700">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3 border-r border-neutral-200 dark:border-neutral-700/50 last:border-r-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-gray-700 dark:text-gray-300">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-4 py-3 border-r border-neutral-200 dark:border-neutral-800/60 last:border-r-0 font-mono text-xs">
                  {formatInlineText(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ----------------------------------------------------------------------
// Categorized Interactive IoC Explorer
// ----------------------------------------------------------------------
function IoCExplorer({ lines }: { lines: string[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const parseRow = (row: string) => {
    return row
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
  };

  const rows = lines.slice(2).map(parseRow);
  const parsedIocs = useMemo(() => {
    return rows.map((r, i) => ({
      index: i,
      category: r[0] || "Other",
      value: r[1] || "",
      description: r[2] || "",
      action: r[3] || "",
    }));
  }, [rows]);

  const categories = useMemo(() => {
    const set = new Set(parsedIocs.map((ioc) => ioc.category));
    return ["ALL", ...Array.from(set)];
  }, [parsedIocs]);

  const filteredIocs = useMemo(() => {
    if (selectedCategory === "ALL") return parsedIocs;
    return parsedIocs.filter((ioc) => ioc.category.toLowerCase() === selectedCategory.toLowerCase());
  }, [parsedIocs, selectedCategory]);

  const handleCopy = async (val: string, index: number) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(val);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
      }
    } catch (e) {
      // Fallback
    }
  };

  return (
    <div className="my-6 space-y-4">
      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 print:hidden">
        <span className="text-xs font-semibold text-neutral-500 flex items-center gap-1">
          <FaFilter className="text-[10px]" /> Filter:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              selectedCategory === cat
                ? "bg-cyan-600 text-white shadow-sm"
                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* IoC Grid / Cards */}
      <div className="grid grid-cols-1 gap-3">
        {filteredIocs.map((ioc) => (
          <div
            key={ioc.index}
            className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 hover:border-cyan-500/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 uppercase tracking-wide">
                  {ioc.category}
                </span>
                <code className="text-xs sm:text-sm font-mono font-bold text-neutral-900 dark:text-cyan-200 break-all">
                  {ioc.value}
                </code>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">{ioc.description}</p>
              {ioc.action && (
                <p className="text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                  <strong className="font-semibold">Action:</strong> {ioc.action}
                </p>
              )}
            </div>

            <button
              onClick={() => handleCopy(ioc.value, ioc.index)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 text-xs font-semibold text-neutral-800 dark:text-neutral-200 transition shrink-0 print:hidden"
              title="Copy indicator value"
              aria-label={`Copy IoC: ${ioc.value}`}
            >
              {copiedIndex === ioc.index ? (
                <>
                  <FaCheck className="text-green-500 text-xs" />
                  <span className="text-green-600 dark:text-green-400">Copied!</span>
                </>
              ) : (
                <>
                  <FaCopy className="text-xs" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// Timeline Stream Parser & Visual Component
// ----------------------------------------------------------------------
function TimelineStream({ content }: { content: string }) {
  const lines = content.split("\n").filter((l) => l.trim().startsWith("- **") || l.trim().startsWith("```text"));

  // Check if content has markdown bullet format
  const bulletItems = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("- **"));

  if (bulletItems.length > 0) {
    return (
      <div className="my-6 relative border-l-2 border-cyan-500/30 ml-4 pl-6 space-y-6">
        {bulletItems.map((item, idx) => {
          // Parse format: - **Timestamp [Phase]**: Details
          const match = item.match(/-\s+\*\*(.*?)\*\*:\s+(.*)/);
          const header = match ? match[1] : item.replace(/^-\s+/, "");
          const body = match ? match[2] : "";

          return (
            <div key={idx} className="relative group">
              {/* Timeline Node Icon */}
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-cyan-500 border-4 border-white dark:border-neutral-900 shadow-sm group-hover:scale-125 transition-transform" />

              <div className="bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-700 dark:text-cyan-400 mb-1">
                  <FaClock className="text-[10px]" />
                  <span>{header}</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {formatInlineText(body)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Fallback to regular content rendering
  return <RenderRawContent content={content} />;
}

// ----------------------------------------------------------------------
// Render Raw Markdown Content Elements
// ----------------------------------------------------------------------
function RenderRawContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced Code Block
    if (line.trim().startsWith("```")) {
      const language = line.trim().replace(/^```/, "").trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // Skip closing fence
      elements.push(<CodeBlock key={`code-${i}`} code={codeLines.join("\n")} language={language} />);
      continue;
    }

    // Markdown Table Detection (line has | and next line has |---)
    if (line.trim().startsWith("|") && lines[i + 1] && lines[i + 1].includes("---")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }

      // Check if table is an IoC table
      const isIocTable = tableLines[0].toLowerCase().includes("ioc") || tableLines[0].toLowerCase().includes("indicator");
      if (isIocTable) {
        elements.push(<IoCExplorer key={`ioc-${i}`} lines={tableLines} />);
      } else {
        elements.push(<MarkdownTable key={`table-${i}`} lines={tableLines} />);
      }
      continue;
    }

    // Blockquote / Alert
    if (line.trim().startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      const quoteText = quoteLines.join("\n");
      const isWarning = quoteText.toLowerCase().includes("verdict") || quoteText.toLowerCase().includes("rebuild");
      elements.push(
        <div
          key={`quote-${i}`}
          className={`my-5 p-5 rounded-2xl border flex items-start gap-3.5 shadow-sm ${
            isWarning
              ? "bg-amber-500/10 border-amber-500/30 text-amber-950 dark:text-amber-200"
              : "bg-cyan-500/10 border-cyan-500/30 text-cyan-950 dark:text-cyan-200"
          }`}
        >
          {isWarning ? (
            <FaTriangleExclamation className="text-amber-500 flex-shrink-0 mt-1 text-xl" />
          ) : (
            <FaCircleInfo className="text-cyan-500 flex-shrink-0 mt-1 text-xl" />
          )}
          <div className="text-sm font-medium leading-relaxed whitespace-pre-line flex-1">
            {formatInlineText(quoteText)}
          </div>
        </div>
      );
      continue;
    }

    // Headings
    if (line.trim().startsWith("#### ")) {
      elements.push(
        <h4 key={`h4-${i}`} className="text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100 mt-6 mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
          {line.replace(/^#### /, "")}
        </h4>
      );
      i++;
      continue;
    }

    if (line.trim().startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white mt-8 mb-3 pb-1 border-b border-neutral-200 dark:border-neutral-800">
          {line.replace(/^### /, "")}
        </h3>
      );
      i++;
      continue;
    }

    // Horizontal Rule
    if (line.trim() === "---") {
      elements.push(<hr key={`hr-${i}`} className="my-8 border-neutral-200 dark:border-neutral-800" />);
      i++;
      continue;
    }

    // Unordered List Items
    if (line.trim().startsWith("- ") || line.trim().startsWith("* ") || line.trim().startsWith("• ")) {
      const listItems: string[] = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* ") || lines[i].trim().startsWith("• "))
      ) {
        listItems.push(lines[i].replace(/^[-*•]\s+/, ""));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-3 space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
          {listItems.map((item, idx) => (
            <li key={idx} className="pl-1">
              {formatInlineText(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered List Items (1. , 2. )
    if (/^\d+\.\s/.test(line.trim())) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        listItems.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-3 space-y-2 list-decimal list-inside text-gray-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
          {listItems.map((item, idx) => (
            <li key={idx} className="pl-1">
              {formatInlineText(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular text paragraph
    if (line.trim() !== "") {
      elements.push(
        <p key={`p-${i}`} className="my-3 text-gray-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
          {formatInlineText(line)}
        </p>
      );
    }

    i++;
  }

  return <div className="space-y-1">{elements}</div>;
}

// ----------------------------------------------------------------------
// Inline Formatter Helper (**bold**, `code`, links)
// ----------------------------------------------------------------------
function formatInlineText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-neutral-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-cyan-700 dark:text-cyan-300 font-mono text-[11px] sm:text-xs font-semibold border border-neutral-300 dark:border-neutral-700/60"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

// ----------------------------------------------------------------------
// Main WriteupRenderer Component
// ----------------------------------------------------------------------
export default function WriteupRenderer({ sections }: WriteupRendererProps) {
  return (
    <div className="space-y-8 w-full max-w-full min-w-0">
      {sections.map((section, i) => {
        const sectionId = generateSectionId(section.heading, i);
        const cleanTitle = section.heading.replace(/^\d+[\.\s\-\:]+/, "").trim();
        const isTimeline = cleanTitle.toLowerCase().includes("timeline");
        const isVerdict = cleanTitle.toLowerCase().includes("verdict") || cleanTitle.toLowerCase().includes("rebuild");

        return (
          <section
            key={i}
            id={sectionId}
            className={`scroll-mt-28 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-cyan-500/30 ${
              isVerdict ? "border-amber-500/40 bg-gradient-to-br from-white to-amber-50/30 dark:from-neutral-900 dark:to-amber-950/20" : ""
            }`}
          >
            {/* Section Header */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-mono font-bold text-xs flex items-center justify-center border border-cyan-500/20">
                  0{i + 1}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white leading-tight">
                  {cleanTitle}
                </h2>
              </div>
            </div>

            {/* Section Content */}
            <div className="text-neutral-800 dark:text-neutral-200">
              {isTimeline ? (
                <TimelineStream content={section.content} />
              ) : (
                <RenderRawContent content={section.content} />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
