"use client";

import { useState } from "react";
import { REVIEWS, type Review } from "@/data/reviews";

// Prioritize genuine CCTV, camera, security, and installation feedback from existing Google reviews
const featuredNames = [
  "Shamini L",
  "Muthu Pandi",
  "K.S.Senthil Kumar",
  "Burhanuddin Habib",
  "Renu Mahesh",
  "YouTube Hari",
  "Karthik Selvam",
  "Dhanapal P",
  "Krishna Priya",
];

const curatedReviews: Review[] = [
  ...featuredNames
    .map((name) => REVIEWS.find((r) => r.author_name === name))
    .filter((r): r is Review => Boolean(r)),
  ...REVIEWS.filter(
    (r) => !featuredNames.includes(r.author_name) && r.text.length > 45
  ).slice(0, 3),
];

export default function SecurityTestimonials() {
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(curatedReviews.length / pageSize);
  const currentReviews = curatedReviews.slice(
    page * pageSize,
    page * pageSize + pageSize
  );

  return (
    <div>
      {/* Rating Summary Pill */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 text-xl">
            <i className="fab fa-google"></i>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading text-2xl font-bold text-white">5.0</span>
              <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                {Array.from({ length: 5 }).map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Based on {REVIEWS.length} verified Google Business reviews for Smart IoT Solutions
            </p>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPage((p) => (p === 0 ? totalPages - 1 : p - 1))}
            aria-label="Previous testimonials"
            className="cursor-pointer w-10 h-10 rounded-xl border border-white/15 bg-slate-900/80 hover:border-cyan-400/50 hover:text-cyan-300 text-slate-300 flex items-center justify-center transition"
          >
            <i className="fas fa-chevron-left text-xs"></i>
          </button>
          <span className="font-mono text-xs text-slate-400 px-2">
            0{page + 1} / 0{totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => (p + 1) % totalPages)}
            aria-label="Next testimonials"
            className="cursor-pointer w-10 h-10 rounded-xl border border-white/15 bg-slate-900/80 hover:border-cyan-400/50 hover:text-cyan-300 text-slate-300 flex items-center justify-center transition"
          >
            <i className="fas fa-chevron-right text-xs"></i>
          </button>
        </div>
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {currentReviews.map((review) => {
          const initials = review.author_name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <div
              key={review.author_name}
              className="sec-glass sec-glass-hover rounded-2xl p-7 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-5 right-6 text-cyan-500/15 text-4xl pointer-events-none">
                <i className="fas fa-quote-right"></i>
              </div>

              <div>
                <div className="flex items-center gap-1 text-amber-400 text-xs mb-4">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <i key={idx} className="fas fa-star"></i>
                  ))}
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-cyan-400/90">
                    Verified Review
                  </span>
                </div>

                <p className="text-slate-200 text-sm leading-relaxed mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-400/40 flex items-center justify-center font-heading font-bold text-xs text-cyan-200 shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <div className="font-heading font-semibold text-sm text-white truncate">
                    {review.author_name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Google Customer · {review.relative_time_description}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Page Indicator Dots */}
      <div className="flex items-center justify-center gap-2 mt-8">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Go to review page ${idx + 1}`}
            onClick={() => setPage(idx)}
            className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 ${
              idx === page ? "w-8 bg-cyan-400" : "w-2 bg-slate-700 hover:bg-slate-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
