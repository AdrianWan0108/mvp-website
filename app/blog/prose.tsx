import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/app/lib/cn";
import type { BlogPhoto } from "./posts/types";

/**
 * Building blocks for post bodies. Posts compose these instead of styling
 * their own markup, so every article shares one type scale and rhythm.
 *
 * Text and standard figures share a 52rem column. Wide figures use the
 * full parent Container, aligning with the navbar's content edges.
 */

const column = "mx-auto w-full max-w-[52rem]";

/** Inline link inside body copy. External links open in a new tab. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="font-medium text-brand-800 underline decoration-brand-400 underline-offset-4 hover:decoration-brand-700"
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export function P({ children, lead = false }: { children: ReactNode; lead?: boolean }) {
  return (
    <p
      className={cn(
        column,
        "mt-6 leading-relaxed text-brand-950",
        lead ? "text-xl sm:text-[1.375rem] sm:leading-relaxed" : "text-lg",
      )}
    >
      {children}
    </p>
  );
}

/** A titled section. The id doubles as an anchor (#starting-with-the-spine). */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-14 sm:mt-20">
      <h2
        id={id}
        className={cn(column, "scroll-mt-28 text-4xl leading-none text-brand-950 sm:text-5xl")}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * One photo. `wide` breaks out of the text column on large screens; `narrow`
 * keeps a lone portrait from filling a whole screen height.
 */
export function Figure({
  photo,
  caption,
  wide = false,
  narrow = false,
}: {
  photo: BlogPhoto;
  caption?: ReactNode;
  wide?: boolean;
  narrow?: boolean;
}) {
  return (
    <figure className={cn("mx-auto mt-8 w-full sm:mt-10", narrow ? "max-w-[30rem]" : !wide && "max-w-[52rem]")}>
      <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={wide
            ? "(min-width: 1280px) 76rem, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            : narrow
              ? "(min-width: 640px) 30rem, calc(100vw - 2.5rem)"
              : "(min-width: 896px) 52rem, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"}
          className="h-auto w-full"
      />
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}

/** A bulleted list in the text column. Pass <li> children. */
export function List({ children }: { children: ReactNode }) {
  return (
    <ul className={cn(column, "mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-brand-950 marker:text-brand-500")}>
      {children}
    </ul>
  );
}

/** A set-apart note, e.g. a safety reminder. Lead with a bold phrase. */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className={cn(column, "mt-8 border-l-4 border-brand-500 bg-brand-50 px-6 py-5 text-lg leading-relaxed text-brand-950 sm:px-8")}>
      {children}
    </aside>
  );
}

/** A simple data table. The first column labels each row. */
export function Table({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className={cn(column, "mt-8 overflow-x-auto")}>
      <table className="w-full border-collapse text-left text-base leading-relaxed text-brand-950 sm:text-lg">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b-2 border-brand-800">
            {head.map((cell) => (
              <th key={cell} scope="col" className="py-3 pr-4 text-sm font-semibold uppercase tracking-[0.14em] text-brand-800">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest], index) => (
            <tr key={index} className="border-b border-brand-200 align-top">
              <th scope="row" className="py-3 pr-4 font-medium">{first}</th>
              {rest.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-3 pr-4">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type FaqItem = { q: string; a: string };

/**
 * Questions and answers. Render it from the post's `faqs` so the visible text
 * always matches the FAQPage structured data the post page emits.
 */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className={cn(column, "mt-6 divide-y divide-brand-200")}>
      {items.map((item) => (
        <div key={item.q} className="py-6">
          {/* Body face, as on /faq: the display face is too compressed for
              full-sentence questions. Inline style because the global
              heading rule outranks utility classes. */}
          <h3
            className="text-xl font-bold leading-snug text-brand-900 sm:text-2xl"
            style={{ fontFamily: "var(--font-body)", letterSpacing: "normal" }}
          >
            {item.q}
          </h3>
          <p className="mt-2 text-lg leading-relaxed text-brand-950">{item.a}</p>
        </div>
      ))}
    </div>
  );
}

/** Keep supporting photos together, with a shared height and no cropping. */
export function FigurePair({
  photos,
  caption,
}: {
  photos: [BlogPhoto, BlogPhoto];
  caption?: ReactNode;
}) {
  return (
    <figure className={cn(column, "my-10 sm:my-14")}>
      <div className="grid items-start gap-2 sm:gap-3" style={{
        gridTemplateColumns: photos.map((photo) => `minmax(0, ${photo.width / photo.height}fr)`).join(" "),
      }}>
        {photos.map((photo) => (
            <Image key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 896px) 34rem, 66vw"
              className="h-auto w-full"
            />
        ))}
      </div>
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return (
    <figcaption className={cn(column, "mt-3 text-sm leading-relaxed text-muted-foreground")}>
      {children}
    </figcaption>
  );
}

/** Related photos stay grouped without recropping; four squares form two mobile rows. */
export function FigureCollage({
  photos,
  caption,
  layout = "flow",
}: {
  photos: [BlogPhoto, BlogPhoto, BlogPhoto, ...BlogPhoto[]];
  caption: ReactNode;
  layout?: "flow" | "grid";
}) {
  return (
    <figure className="mx-auto my-10 w-full sm:my-14">
      <div
        className={cn(
          "grid grid-cols-2 items-start gap-2 sm:gap-3",
          layout === "grid"
            ? photos.length === 4 ? "lg:grid-cols-4" : "md:grid-cols-3"
            : "md:grid-cols-[var(--photo-columns)]",
        )}
        style={layout === "grid" ? undefined : {
          "--photo-columns": photos.map((photo) => `minmax(0, ${photo.width / photo.height}fr)`).join(" "),
        } as CSSProperties}
      >
        {photos.map((photo, index) => (
            <Image key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={layout === "grid" ? photos.length === 4
                ? "(min-width: 1280px) 19rem, (min-width: 1024px) 25vw, 50vw"
                : "(min-width: 1280px) 25rem, (min-width: 768px) 33vw, 50vw" : index === 0
                ? "(min-width: 1280px) 36rem, (min-width: 768px) 48vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
                : "(min-width: 1280px) 25rem, (min-width: 768px) 33vw, 50vw"}
              className={cn("h-auto w-full", layout === "flow" && index === 0 && "col-span-2 md:col-span-1")}
            />
        ))}
      </div>
      <Caption>{caption}</Caption>
    </figure>
  );
}

/**
 * A collage of mixed landscape and portrait photos. Each inner array is one
 * row; columns are sized by aspect ratio so a row shares one height and
 * nothing is cropped.
 *
 * Three across is too small on a phone, so below `sm` either pass
 * `mobileRows` (a different arrangement of the same photos) or set
 * `mobile="swipe"` to turn each row into a strip the reader swipes through.
 */
export function FigureRows({
  rows,
  mobileRows,
  mobile = "rows",
  caption,
}: {
  rows: BlogPhoto[][];
  mobileRows?: BlogPhoto[][];
  mobile?: "rows" | "swipe";
  caption?: ReactNode;
}) {
  const swipe = mobile === "swipe" && !mobileRows;
  const grid = (set: BlogPhoto[][], className: string) => (
    <div className={cn("gap-2 sm:gap-3", className)}>
      {set.map((row) => (
        <div
          key={row[0].src}
          className={cn(
            "items-start gap-2 sm:gap-3",
            swipe ? "flex snap-x snap-mandatory overflow-x-auto sm:grid sm:overflow-visible" : "grid",
          )}
          style={{
            gridTemplateColumns: row.map((photo) => `minmax(0, ${photo.width / photo.height}fr)`).join(" "),
          }}
        >
          {row.map((photo) => (
            <Image key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={row.length > 2
                ? "(min-width: 1024px) 21rem, (min-width: 640px) 33vw, 72vw"
                : "(min-width: 1024px) 44rem, 70vw"}
              className={cn("h-auto", swipe ? "w-[72%] shrink-0 snap-start sm:w-full" : "w-full")}
            />
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <figure className="mx-auto my-10 w-full max-w-[64rem] sm:my-14">
      {mobileRows ? (
        <>
          {grid(mobileRows, "grid sm:hidden")}
          {grid(rows, "hidden sm:grid")}
        </>
      ) : grid(rows, "grid")}
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}

/** A pulled-out line in someone's own words. */
export function Quote({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <figure className={cn(column, "mt-10 border-l-4 border-brand-500 pl-6 sm:pl-8")}>
      <blockquote className="font-serif text-3xl leading-tight tracking-[0.03em] text-brand-800 sm:text-4xl">
        {children}
      </blockquote>
      {cite && (
        <figcaption className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">
          {cite}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Instagram post/reel embed. Instagram serves a plain iframe at
 * <post url>/embed, so no third-party script is loaded. The frame is portrait
 * and capped in width so it never dominates the column.
 */
export function InstagramEmbed({ url, title }: { url: string; title: string }) {
  const src = `${url.replace(/\/?(\?.*)?$/, "")}/embed/`;
  return (
    <div className={cn(column, "mt-10 flex justify-center")}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allowFullScreen
        className="h-[min(44rem,85vh)] w-full max-w-[26rem] border border-border bg-white"
      />
    </div>
  );
}
