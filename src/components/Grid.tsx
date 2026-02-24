"use client";
import { BlogPost } from "../types/blog";
import { useMemo, useState } from "react";
import Card from "./Card";
import Modal from "./Modal";
import Search from "./Search";
import Categories from "./Categories";

export default function Grid({ posts }: { posts: BlogPost[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [sel, setSel] = useState<BlogPost | null>(null);

  const cats = [...new Set(posts.map((p) => p.category))];

  const filtered = useMemo(
    () =>
      posts.filter((p) => {
        const s = (p.title + p.description + p.content_text)
          .toLowerCase()
          .includes(q.toLowerCase());
        const c = cat === "all" || p.category === cat;
        return s && c;
      }),
    [posts, q, cat]
  );

  return (
    <>
      <Search v={q} set={setQ} />
      <Categories list={cats} active={cat} set={setCat} />
      <p className="text-sm mb-4">{filtered.length} results</p>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Card key={p.id} p={p} on={() => setSel(p)} />
        ))}
      </section>

      {filtered.length === 0 && <p>No results found</p>}

      {sel && <Modal p={sel} close={() => setSel(null)} />}
    </>
  );
}
