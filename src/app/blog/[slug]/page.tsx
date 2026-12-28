import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { blogPosts, getPost } from "@/lib/blog";
import { formatUsDate } from "@/lib/dates";
import { getWebsitePhone, site } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const phone = getWebsitePhone();

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: site.name,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={ld} />
      <article>
        <header className="border-b border-[oklch(0.88_0.02_230)] bg-[oklch(0.96_0.015_220)] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs uppercase tracking-[0.14em] text-[oklch(0.5_0.03_235)]">
              <Link href="/blog" className="hover:underline">
                Resources
              </Link>
              {" · "}
              {formatUsDate(post.publishedAt)}
              {post.updatedAt !== post.publishedAt && ` · Updated ${formatUsDate(post.updatedAt)}`}
            </p>
            <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg text-[oklch(0.4_0.03_235)]">
              {post.description}
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl space-y-5 px-4 py-14 text-base leading-relaxed text-[oklch(0.35_0.03_235)] sm:px-6">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
          <div className="border-t pt-6">
            <h2 className="font-heading text-2xl font-semibold">Related service information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li><Link href="/services/hydro-jetting" className="underline">Hydro jetting and pricing factors</Link></li>
              <li><Link href="/services/residential" className="underline">Residential drain and sewer cleaning</Link></li>
              <li><Link href="/services/commercial" className="underline">Commercial drain cleaning</Link></li>
              <li><Link href="/contact" className="underline">Request a consultation</Link></li>
            </ul>
          </div>
        </div>
      </article>
      <CtaBand phoneDisplay={phone.display} phoneTel={phone.tel} />
    </>
  );
}
