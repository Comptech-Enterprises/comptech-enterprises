"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Share2 } from "lucide-react";
import { BlogPost } from "@/lib/blog-data";
import { BlogScrollTracker } from "@/components/blog/BlogScrollTracker";
import { BlogToc } from "@/components/blog/BlogToc";
import { AuthorAvatar, AuthorBio } from "@/components/blog/AuthorBio";
import { BlogCtaForm } from "@/components/blog/BlogCtaForm";
import { BlogMobileCta } from "@/components/blog/BlogMobileCta";

// Dates are stored as "Dec 19, 2026"; parse as UTC so server and browser agree.
const toDate = (d: string) => new Date(`${d} UTC`);
const isoDay = (d: string) => toDate(d).toISOString().slice(0, 10);
const longDate = (d: string) =>
  toDate(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/**
 * Video links in the article show a thumbnail first and turn into the YouTube player on click.
 * Without JavaScript, or on a modified click, they open the video on YouTube.
 */
function playVideo(e: MouseEvent<HTMLDivElement>) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-youtube-id]");
  if (!link) return;
  e.preventDefault();
  const frame = document.createElement("iframe");
  frame.allow = "autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.title = link.dataset.title ?? "YouTube video";
  frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtubeId}?autoplay=1&playsinline=1`;
  link.replaceWith(frame);
  frame.focus();
}

export function BlogPostClient({ post, relatedPosts }: { post: BlogPost; relatedPosts: BlogPost[] }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* share dismissed */
    }
  };

  return (
    <main className="min-h-screen bg-white pb-[120px] pt-36 text-[#121317] md:pt-40">
      <BlogScrollTracker slug={post.slug} title={post.title} />
      <BlogMobileCta formId="blog-cta-form" />
      <article>
        {/* Header: narrow column */}
        <header className="mx-auto max-w-[1045px] px-5 sm:px-10">
          <h1
            className="text-[36px] leading-[1.05] tracking-[-0.03em] md:text-[56px]"
            style={{ fontWeight: 450 }}
          >
            {post.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-[#5f6368]">
              <AuthorAvatar author={post.author} size={44} />
              <div>
                <p>
                  <span className="font-medium text-[#121317]">Reviewed by {post.author.name}</span>
                  <span className="block text-xs sm:inline sm:text-sm">
                    <span className="hidden sm:inline">, </span>
                    {post.author.role}
                  </span>
                </p>
                <p className="mt-1 text-xs sm:text-sm">
                  Last updated:{" "}
                  <time dateTime={isoDay(post.modifiedDate ?? post.publishDate)}>{longDate(post.modifiedDate ?? post.publishDate)}</time>
                  <span aria-hidden> · </span>
                  {post.readTime}
                </p>
              </div>
            </div>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(33,34,38,0.12)] bg-white px-4 py-1.5 text-[13px] text-[#3c4043] transition-colors hover:bg-[#f1f3f4]"
            >
              {copied ? <Check size={14} /> : <Share2 size={14} />}
              {copied ? "Link copied" : "Share"}
            </button>
          </div>
        </header>

        {/* Hero: wider than text column */}
        <div className="mx-auto mt-10 max-w-[1323px] px-5 sm:px-10">
          <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-[32px] border border-black/10 bg-[#f1f3f4]">
            <Image
              src={post.coverImage}
              alt={post.coverAlt ?? post.title}
              fill
              priority
                fetchPriority="high"
              sizes="(min-width: 1323px) 1323px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Body: contents on the left, article in the middle, form on the right (wide screens) */}
        <div className="mx-auto mt-14 grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-10 xl:grid-cols-[230px_minmax(0,1fr)_300px] xl:gap-12">
          <div className="mx-auto w-full max-w-[965px]">
            <BlogToc content={post.content} />
          </div>
          <div className="mx-auto w-full min-w-0 max-w-[965px]">
          <div
            className="blog-body max-w-none text-[17px] leading-[1.6] text-[#2f3034]
              prose-headings:font-normal prose-headings:tracking-[-0.02em] prose-headings:text-[#121317]
              prose-h2:mb-4 prose-h2:mt-14 prose-h2:text-[32px] prose-h2:leading-tight
              prose-h3:mb-3 prose-h3:mt-10 prose-h3:text-2xl
              prose-p:my-5
              prose-a:text-[#121317] prose-a:underline
              prose-code:rounded prose-code:bg-[#f1f3f4] prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm
              prose-pre:rounded-2xl prose-pre:bg-[#121317] prose-pre:p-6
              prose-img:rounded-2xl prose-blockquote:border-l-2 prose-blockquote:pl-4"
            onClick={playVideo}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {post.tags.length > 0 && (
            <div className="mt-14 flex flex-wrap gap-2 border-t border-[rgba(33,34,38,0.06)] pt-8">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-[#f1f3f4] px-3 py-1 text-xs text-[#3c4043]">
                  {tag}
                </span>
              ))}
            </div>
          )}

          </div>
          <div className="mx-auto w-full max-w-[965px]">
            <div className="mb-10">
              <AuthorBio author={post.author} />
            </div>
            <div id="blog-cta-form" className="scroll-mt-28 xl:sticky xl:top-28">
              <BlogCtaForm key={post.slug} slug={post.slug} />
            </div>
          </div>
        </div>
      </article>

      {/* More posts */}
      {relatedPosts.length > 0 && (
        <aside aria-label="More posts" className="mx-auto mt-24 max-w-[1440px] px-5 sm:px-10">
          <p className="text-[34px] tracking-[-0.02em]" style={{ fontWeight: 450 }}>
            More posts
          </p>
          <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
            {relatedPosts.slice(0, 4).map((rel) => (
              <div
                key={rel.slug}
                className="flex flex-col-reverse gap-6 border-b border-[rgba(33,34,38,0.06)] pb-9 sm:flex-row sm:items-center sm:justify-between sm:gap-12"
              >
                <div className="flex min-w-0 max-w-[440px] flex-col gap-5">
                  <Link href={`/blog/${rel.slug}`}>
                    <p className="text-[24px] leading-[1.15] tracking-[-0.01em] text-[#2f3034]" style={{ fontWeight: 450 }}>
                      {rel.title}
                    </p>
                  </Link>
                  <div className="text-[13px] text-[#5f6368]">
                    {rel.publishDate} · {rel.readTime}
                  </div>
                </div>
                <Link
                  href={`/blog/${rel.slug}`}
                  className="relative block aspect-[1200/630] w-full shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-[#f1f3f4] sm:w-[200px]"
                >
                  <Image src={rel.coverImage} alt={rel.coverAlt ?? rel.title} fill sizes="(min-width: 640px) 200px, 100vw" className="object-cover" />
                </Link>
              </div>
            ))}
          </div>
        </aside>
      )}
    </main>
  );
}
