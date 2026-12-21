import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";
import { formatUsDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Resources & Guides",
  description:
    "Hydro jetting guides and drain cleaning tips for Northbrook, Illinois homeowners and commercial property managers. Updated for ongoing SEO.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = [...blogPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
        Resources & guides
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-[oklch(0.4_0.03_235)]">
        Practical articles that answer real search questions—and keep the site
        fresh for continuous SEO. New posts can be added anytime in the content
        library.
      </p>
      <ul className="mt-12 space-y-10">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="border-t border-[oklch(0.85_0.03_230)] pt-8"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-[oklch(0.5_0.03_235)]">
              {formatUsDate(post.publishedAt)}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold leading-snug">
              <Link href={`/blog/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-3xl text-base text-[oklch(0.42_0.03_235)]">
              {post.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
