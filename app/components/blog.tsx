"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface Article {
  title: string;
  summary: string;
  url: string;
  date: string;
  readTime: string;
  tag: string;
}

const articles: Article[] = [
  {
    title: "Where RAG Fails: Understanding the Limitations",
    summary:
      "A practical look at why Retrieval-Augmented Generation breaks down in real applications — chunking pitfalls, retrieval blind spots, and what actually helps AI answer questions from your own documents.",
    url: "https://rvindra.hashnode.dev/rag-beginner-guide",
    date: "Jul 18, 2026",
    readTime: "8 min read",
    tag: "Vector RAG",
  },
  {
    title: "Context Window — Humans vs. LLMs",
    summary:
      "How memory actually works for large language models compared to human recall, and why understanding context windows changes how you should prompt and design AI applications.",
    url: "https://rvindra.hashnode.dev/context-window-llm",
    date: "Jul 13, 2026",
    readTime: "4 min read",
    tag: "LLM Architecture",
  },
  {
    title: "How ChatGPT Understands Your Questions",
    summary:
      "Tracing the path from raw text to intelligent response — tokenization, embeddings, and attention explained simply, for anyone curious what's really happening under the hood.",
    url: "https://rvindra.hashnode.dev/how-chatgpt-understands-your-questions",
    date: "Jul 1, 2026",
    readTime: "6 min read",
    tag: "Transformers",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 md:py-28 border-t border-border/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground block">
              06 — Writing
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Technical Writing &amp; Notes.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              Essays on Hashnode breaking down RAG failure modes, context windows, and how modern language models work.
            </p>
          </div>

          <a
            href="https://rvindra.hashnode.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-amber-700 dark:hover:text-amber-400 transition-colors self-start sm:self-end shrink-0"
          >
            <span>All Articles on Hashnode</span>
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Clean 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {articles.map((article) => (
            <a
              key={article.url}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 sm:p-6 rounded-2xl bg-card border border-border hover:border-foreground/25 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted-foreground mb-3">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <ArrowUpRight
                    size={15}
                    className="text-muted-foreground group-hover:text-amber-700 dark:group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                  />
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="font-mono text-amber-700 dark:text-amber-400 font-medium">
                  {article.tag}
                </span>
                <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors flex items-center gap-1">
                  Read Essay
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
