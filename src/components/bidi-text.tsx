import { cn } from "@/lib/cn";

type Props = {
  lang: "ar" | "en";
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span" | "div" | "blockquote";
};

/**
 * Text in a specific language. Sets lang and dir so Arabic renders right-to-left
 * in Naskh, and English stays left-to-right, whatever the surrounding layout.
 */
export function BidiText({ lang, children, className, as: Tag = "p" }: Props) {
  return (
    <Tag lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={cn(lang === "en" && "font-display", className)}>
      {children}
    </Tag>
  );
}

/** Arabic words quoted inside English text. */
const ARABIC_RUN = /([\u0600-\u06FF][\u0600-\u06FF\u064B-\u065F\s]*[\u0600-\u06FF]|[\u0600-\u06FF])/;

/** English words quoted inside Arabic text, such as "used to" or "-ing". */
const LATIN_RUN = /(-?[A-Za-z](?:[A-Za-z0-9'’\-\s/]*[A-Za-z])?)/;

/** Arabic text that quotes English: each English run is isolated so it stays left-to-right. */
export function ArabicNoteText({ text }: { text: string }) {
  return text.split(LATIN_RUN).map((part, i) =>
    i % 2 === 1 ? (
      // Short phrases such as "used to" stay on one line; long ones may wrap.
      <bdi key={i} lang="en" dir="ltr" className={part.length <= 24 ? "whitespace-nowrap" : undefined}>
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

/** English text that quotes Arabic: each Arabic run is isolated so it keeps its own direction. */
export function NoteText({ text }: { text: string }) {
  return text.split(ARABIC_RUN).map((part, i) =>
    i % 2 === 1 ? (
      <bdi key={i} lang="ar" className="whitespace-nowrap">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}
