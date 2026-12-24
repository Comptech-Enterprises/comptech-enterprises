import Image from "next/image";
import { Linkedin, Search } from "lucide-react";
import type { BlogPost } from "@/lib/blog-data";

export function AuthorAvatar({ author, size }: { author: BlogPost["author"]; size: number }) {
  const initials = author.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <span
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e4e6e8] font-semibold text-[#5f6368]"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {author.avatar ? (
        <Image src={author.avatar} alt={`${author.name}, ${author.role}`} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}

const ICON_BUTTON =
  "flex h-10 w-10 items-center justify-center rounded-lg bg-[#f1f3f4] text-[#121317] transition-colors hover:bg-[#e4e6e8]";

/** Author card shown beside the article. Only profiles the author actually has get an icon. */
export function AuthorBio({ author }: { author: BlogPost["author"] }) {
  const profiles = [
    { label: "LinkedIn", href: author.linkedin, icon: <Linkedin size={17} /> },
    { label: "Search profile", href: author.searchProfile, icon: <Search size={17} /> },
  ].filter((p) => p.href);

  return (
    <section aria-label="About the author">
      <div className="flex items-center gap-4">
        <AuthorAvatar author={author} size={64} />
        <div>
          <p className="text-base font-semibold text-[#121317]">{author.name}</p>
          <p className="text-xs text-[#5f6368]">{author.role}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[#3c4043]">{author.bio}</p>
      {profiles.length > 0 && (
        <div className="mt-4 flex items-center gap-2">
          {profiles.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${author.name} on ${p.label}`} title={p.label} className={ICON_BUTTON}>
              {p.icon}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
