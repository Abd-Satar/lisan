"use client";

import { useState, useSyncExternalStore } from "react";
import { Volume2 } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

const subscribeNothing = () => () => {};

/** Reads a word aloud with the browser's speech synthesis. Hidden where unsupported. */
export function SpeakButton({
  text,
  lang = "en-GB",
  label,
  className,
}: {
  text: string;
  lang?: string;
  /** The button's accessible name; by default "Listen to “text”". */
  label?: string;
  className?: string;
}) {
  const { t, f } = useI18n();
  const [speaking, setSpeaking] = useState(false);

  // false on the server and during hydration, then the real value in the browser.
  const supported = useSyncExternalStore(subscribeNothing, () => "speechSynthesis" in window, () => false);
  if (!supported) return null;

  function speak(e: React.MouseEvent) {
    e.stopPropagation();
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    const voice = synth.getVoices().find((v) => v.lang.replace("_", "-").startsWith(lang.slice(0, 2)));
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utterance);
  }

  return (
    <button
      type="button"
      onClick={speak}
      aria-label={label ?? f(t.vocabulary.listen, { text })}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-accent transition-colors hover:border-teal-600 hover:bg-accent-soft",
        speaking && "border-teal-600 bg-accent-soft",
        className,
      )}
    >
      <Volume2 className={cn("size-4", speaking && "animate-pulse")} aria-hidden />
    </button>
  );
}
