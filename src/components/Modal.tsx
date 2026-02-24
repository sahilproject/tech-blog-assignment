"use client";

import { BlogPost } from "../types/blog";
import { useEffect } from "react";

export default function Modal({
  p,
  close,
}: {
  p: BlogPost;
  close: () => void;
}) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [close]);

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center p-6 z-50"
      onClick={close}
    >
      <div
        className="bg-white w-full max-w-3xl rounded-xl shadow-lg relative max-h-[85vh] overflow-y-auto p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={close}
          className="absolute right-4 top-4 text-3xl font-bold text-gray-600 hover:text-red-500"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-4 pr-8">{p.title}</h2>

        <div
          className="space-y-4 text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: p.content_html }}
        />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description: p.description,
            image: p.photo_url,
            datePublished: p.created_at,
            dateModified: p.updated_at,
            author: {
              "@type": "Person",
              name: "Tech Blog Author",
            },
          }),
        }}
      />
    </div>
  );
}
