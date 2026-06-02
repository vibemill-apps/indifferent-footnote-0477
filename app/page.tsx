"use client";

import { useState } from "react";
import { articleData } from "@/lib/data";

export default function TrackerPage() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [selectedParagraph, setSelectedParagraph] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#f5f0eb] text-[#1a1a1a]">
      <article className="mx-auto max-w-[640px] px-6 py-12">
        {/* Magazine-style hero */}
        <header className="mb-12 border-b border-[#d4ccc4] pb-10">
          <h1 className="font-serif text-5xl leading-tight tracking-tight text-[#2c241b] md:text-6xl">
            {articleData.title}
          </h1>
          <p className="mt-4 font-serif text-xl italic text-[#6b5e52]">
            {articleData.subtitle}
          </p>

          {/* Hero counter */}
          <div className="mt-8 flex items-baseline gap-2">
            <span className="font-serif text-7xl font-bold tracking-tighter text-[#1a1a1a] md:text-8xl">
              {articleData.heroNumber}
            </span>
            <span className="max-w-xs font-sans text-sm uppercase tracking-wider text-[#6b5e52]">
              {articleData.heroNumberLabel}
            </span>
          </div>

          <p className="mt-6 font-serif text-lg leading-relaxed text-[#3d342c]">
            {articleData.lede}
          </p>
        </header>

        {/* Narrative body */}
        <div className="space-y-6">
          {articleData.paragraphs.map((para, idx) => (
            <div key={idx} className="relative">
              <p
                className={`font-serif text-lg leading-[1.8] text-[#2c241b] transition-colors duration-200 ${
                  selectedParagraph === idx ? "bg-[#e8dfd4] px-2 -mx-2 rounded" : ""
                }`}
                onClick={() =>
                  setSelectedParagraph(selectedParagraph === idx ? null : idx)
                }
              >
                {para}
              </p>
              {/* Inline data reference indicator */}
              {para.includes("climbed to 42") || para.includes("42") ? (
                <button
                  className="mt-1 inline-flex items-center gap-1 text-xs font-sans uppercase tracking-wider text-[#8b7a6b] hover:text-[#1a1a1a] transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    document
                      .getElementById("timeline-section")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span>→</span> View timeline data
                </button>
              ) : null}
            </div>
          ))}
        </div>

        {/* Sparse data section */}
        <section id="timeline-section" className="mt-16 border-t border-[#d4ccc4] pt-10">
          <h2 className="font-serif text-2xl font-semibold text-[#2c241b]">
            The chronology of a bet
          </h2>

          {/* Inline timeline */}
          <div className="mt-8 space-y-6">
            {articleData.timeline.map((point, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-[#8b7a6b]" />
                  {idx < articleData.timeline.length - 1 && (
                    <div className="h-8 w-px bg-[#d4ccc4]" />
                  )}
                </div>
                <div className="flex-1">
                  <time className="font-sans text-xs uppercase tracking-wider text-[#6b5e52]">
                    {new Date(point.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <p className="font-serif text-base text-[#2c241b]">
                    {point.label}
                  </p>
                  <p className="font-sans text-sm font-medium text-[#8b7a6b]">
                    Market price: {point.value}¢
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Small data list */}
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3">
            {articleData.dataList.map((item, idx) => (
              <div key={idx} className="flex justify-between border-b border-[#e8dfd4] pb-2">
                <span className="font-sans text-sm text-[#6b5e52]">
                  {item.label}
                </span>
                <span className="font-serif text-sm font-semibold text-[#1a1a1a]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Simple chart (inline SVG bar chart) */}
          <div className="mt-10">
            <h3 className="font-serif text-lg font-semibold text-[#2c241b]">
              Contract price over time
            </h3>
            <div className="mt-4 flex items-end gap-2">
              {articleData.timeline.map((point, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div
                    className="w-10 bg-[#8b7a6b] transition-all duration-300"
                    style={{
                      height: `${point.value * 1.2}px`,
                      minHeight: "8px",
                    }}
                  />
                  <span className="mt-1 text-[10px] font-sans uppercase tracking-wider text-[#6b5e52]">
                    {new Date(point.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology toggle */}
        <div className="mt-12 border-t border-[#d4ccc4] pt-6">
          <button
            className="font-sans text-sm uppercase tracking-wider text-[#6b5e52] hover:text-[#1a1a1a] transition-colors"
            onClick={() => setShowMethodology(!showMethodology)}
          >
            {showMethodology ? "Hide methodology" : "Show methodology"}
          </button>
          {showMethodology && (
            <div className="mt-4 rounded bg-[#e8dfd4] p-4">
              <p className="font-serif text-sm leading-relaxed text-[#3d342c]">
                Data points are drawn from public court filings, Kalshi market data provided to
                investigators, and reporting by NPR. Market prices are approximate and based on
                closing prices for each date. The investigation is ongoing; all figures are subject
                to change. This tracker reflects information available as of June 2, 2026.
              </p>
              <p className="mt-3 font-sans text-xs text-[#6b5e52]">
                Source:{" "}
                <a
                  href={articleData.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#1a1a1a]"
                >
                  {articleData.sourceName}
                </a>
              </p>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
