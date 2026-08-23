"use client";

import React, { useState } from "react";
import { FaCopy, FaCheck, FaTerminal, FaCircleInfo, FaTriangleExclamation } from "react-icons/fa6";

interface Section {
  heading: string;
  content: string;
}

interface WriteupRendererProps {
  sections: Section[];
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-neutral-700/60 bg-neutral-950 text-neutral-100 shadow-md w-full max-w-full min-w-0">
      <div className="flex items-center justify-between px-4 py-2 bg-neutral-900 border-b border-neutral-800 text-xs font-mono text-neutral-400">
        <span className="flex items-center gap-2 text-cyan-400 font-semibold">
          <FaTerminal className="text-xs" /> {language ? language.toUpperCase() : "SHELL"}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors text-xs"
          title="Copy command to clipboard"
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

function MarkdownTable({ lines }: { lines: string[] }) {
  const parseRow = (row: string) => {
    return row
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
  };

  const headers = parseRow(lines[0]);
  const rows = lines.slice(2).map(parseRow);

  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm w-full max-w-full min-w-0">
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
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RenderContent({ content }: { content: string }) {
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
      elements.push(<MarkdownTable key={`table-${i}`} lines={tableLines} />);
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
          className={`my-4 p-4 rounded-xl border flex items-start gap-3 ${
            isWarning
              ? "bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200"
              : "bg-cyan-500/10 border-cyan-500/30 text-cyan-950 dark:text-cyan-200"
          }`}
        >
          {isWarning ? (
            <FaTriangleExclamation className="text-amber-500 flex-shrink-0 mt-0.5 text-lg" />
          ) : (
            <FaCircleInfo className="text-cyan-500 flex-shrink-0 mt-0.5 text-lg" />
          )}
          <div className="text-sm font-medium leading-relaxed whitespace-pre-line">{quoteText}</div>
        </div>
      );
      continue;
    }

    // Headings
    if (line.trim().startsWith("#### ")) {
      elements.push(
        <h4 key={`h4-${i}`} className="text-base font-bold text-neutral-800 dark:text-neutral-200 mt-6 mb-2">
          {line.replace(/^#### /, "")}
        </h4>
      );
      i++;
      continue;
    }

    if (line.trim().startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="text-lg font-bold text-neutral-900 dark:text-white mt-8 mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
          {line.replace(/^### /, "")}
        </h3>
      );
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
        <ul key={`ul-${i}`} className="my-3 space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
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
        <ol key={`ol-${i}`} className="my-3 space-y-2 list-decimal list-inside text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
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
        <p key={`p-${i}`} className="my-3 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
          {formatInlineText(line)}
        </p>
      );
    }

    i++;
  }

  return <div className="space-y-1">{elements}</div>;
}

function formatInlineText(text: string): React.ReactNode {
  // Simple inline parser for **bold** and `code`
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
          className="px-1.5 py-0.5 mx-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-cyan-700 dark:text-cyan-300 font-mono text-xs sm:text-sm font-semibold border border-neutral-300 dark:border-neutral-700/60"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function WriteupRenderer({ sections }: WriteupRendererProps) {
  return (
    <div className="space-y-10">
      {sections.map((section, i) => (
        <section key={i} className="scroll-mt-24">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <span>{section.heading}</span>
            <span className="text-xs font-mono font-normal text-neutral-400 dark:text-neutral-500">
              0{i + 1}
            </span>
          </h2>
          <RenderContent content={section.content} />
        </section>
      ))}
    </div>
  );
}
