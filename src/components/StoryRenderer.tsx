// components/StoryRenderer.tsx
"use client";

import React, { ElementType, useEffect, useRef, useState } from "react";

interface ParagraphBlock {
  type: "paragraph";
  text: string;
}

interface QuoteBlock {
  type: "quote";
  text: string;
  author?: string;
}

interface HeadingBlock {
  type: "heading";
  level: 2 | 3 | 4;
  text: string;
}

interface ListBlock {
  type: "list";
  items: string[];
}

interface StatItem {
  value: string;
  label: string;
}

interface StatsBlock {
  type: "stats";
  items: StatItem[];
}

interface TableBlock {
  type: "table";
  headers: string[];
  rows: string[][];
}

interface ProfileBlock {
  type: "profile";
  name: string;
  age: number;
  story: string;
  income: string;
}

type StoryBlock =
  | ParagraphBlock
  | QuoteBlock
  | HeadingBlock
  | ListBlock
  | StatsBlock
  | TableBlock
  | ProfileBlock;

export interface Story {
  title: string;
  subtitle: string;
  location: string;
  heroImage: string;
  content: StoryBlock[];
  footer: string;
}

interface StoryRendererProps {
  story: Story;
}

export function StoryRenderer({ story }: StoryRendererProps) {
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  const contentRef = useRef<HTMLDivElement>(null);

  // Generate unique, safe heading IDs
  useEffect(() => {
    const found: { id: string; text: string }[] = [];
    const usedIds = new Set<string>();

    if (contentRef.current) {
      contentRef.current.querySelectorAll("h2").forEach((el) => {
        const baseId = (el.textContent || "")
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/^-+|-+$/g, "");

        // Ensure uniqueness
        let id = baseId;
        let counter = 1;
        while (usedIds.has(id)) {
          id = `${baseId}-${counter}`;
          counter++;
        }
        usedIds.add(id);

        el.setAttribute("id", id);
        found.push({ id, text: el.textContent || "" });
      });
    }
    setHeadings(found);
  }, [story]);

  // Scroll spy for active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "0px 0px -80% 0px", threshold: 0.1 }
    );

    const elements = contentRef.current?.querySelectorAll("h2, h3");
    elements?.forEach((section) => {
      if (section.id) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [headings]);

  // Smooth scroll
  const handleScrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const renderBlock = (block: StoryBlock, index: number) => {
    switch (block.type) {
      case "paragraph":
        return (
          <p key={index} className="text-gray-700 leading-relaxed my-5">
            {block.text}
          </p>
        );

      case "quote":
        return (
          <blockquote
            key={index}
            className="my-10 pl-6 border-l-4 border-emerald-600 italic text-lg text-gray-800 bg-emerald-50/40 rounded-r-xl py-4"
          >
            “{block.text}”
            {block.author && (
              <footer className="mt-3 text-sm text-right text-emerald-700 font-medium">
                — {block.author}
              </footer>
            )}
          </blockquote>
        );

      case "heading":
        const HeadingTag = `h${block.level}` as ElementType;
        const headingStyles =
          block.level === 2
            ? "text-3xl font-bold mt-12 mb-6 text-gray-900 tracking-tight scroll-mt-28"
            : block.level === 3
            ? "text-2xl font-semibold mt-10 mb-4 text-emerald-800 scroll-mt-28"
            : "text-xl font-semibold mt-8 mb-3 text-gray-700 scroll-mt-28";
        return (
          <HeadingTag key={index} className={headingStyles}>
            {block.text}
          </HeadingTag>
        );

      case "list":
        return (
          <ul
            key={index}
            className="list-disc pl-8 my-6 space-y-2 text-gray-700 marker:text-emerald-600"
          >
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );

      case "stats":
        return (
          <div
            key={index}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 my-10"
          >
            {block.items.map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-center shadow-sm hover:shadow-md transition-all duration-300"
              >
                <h3 className="text-3xl font-bold text-emerald-700">
                  {stat.value}
                </h3>
                <p className="text-gray-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        );

      case "table":
        return (
          <div
            key={index}
            className="my-8 overflow-x-auto border border-emerald-100 rounded-xl"
          >
            <table className="min-w-full border-collapse text-gray-800">
              <thead className="bg-emerald-50">
                <tr>
                  {block.headers.map((header, i) => (
                    <th
                      key={i}
                      className="px-5 py-3 font-semibold border-b border-emerald-100 text-left"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="even:bg-white odd:bg-emerald-50/30 hover:bg-emerald-50 transition-colors"
                  >
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className="px-5 py-3 border-b border-emerald-100"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "profile":
        return (
          <div
            key={index}
            className="my-10 p-6 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border-l-4 border-emerald-500 shadow-sm"
          >
            <h4 className="text-lg font-bold text-emerald-800">
              {block.name}, {block.age}
            </h4>
            <p className="mt-3 text-gray-700">{block.story}</p>
            <p className="mt-3 font-medium text-gray-800">
              Monthly income:{" "}
              <span className="text-emerald-700 font-semibold">
                {block.income}
              </span>
            </p>
          </div>
        );

      default:
        
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-emerald-50/30 to-white text-gray-800">
        <div className="p-10   max-w-3xl">
            <h1 className="text-5xl font-extrabold mb-2 tracking-tight ">
              {story.title}
            </h1>
          </div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 px-6 py-16">
        {/* Table of Contents */}
        <aside className="lg:w-1/4 lg:sticky lg:max-h-96 lg:overflow-y-auto lg:top-28  bg-white/60 border border-emerald-100 rounded-2xl p-6 shadow-sm backdrop-blur-sm">
          <h2 className="text-emerald-700 font-semibold mb-3">
            Table of Contents
          </h2>
          <ul className="space-y-2 text-sm text-gray-700">
            {headings.map((h) => (
              <li
                key={h.id}
                onClick={() => handleScrollTo(h.id)}
                className={`cursor-pointer transition-colors hover:text-emerald-700 ${
                  activeId === h.id ? "text-emerald-700 font-medium" : ""
                }`}
              >
                 {h.text}
              </li>
            ))}
          </ul>
        </aside>

        {/* Story Content */}
        <article
          ref={contentRef}
          className="lg:w-3/4 prose prose-lg prose-emerald max-w-none"
        >
          {story.content.map(renderBlock)}
        </article>
      </div>

      {/* Footer — now safe and simple */}
      <footer className="max-w-4xl mx-auto px-6 pb-16 text-center text-gray-500 text-sm border-t border-emerald-100 pt-8">
        {story.footer}
      </footer>
    </main>
  );
}
