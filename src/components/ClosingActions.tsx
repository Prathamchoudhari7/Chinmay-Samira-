"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, RotateCcw, Share2 } from "lucide-react";
import { useExperience } from "@/components/ExperienceContext";
import { siteMeta } from "@/data/wedding";

type Fallback = { url: string; copied: boolean } | null;

/** Always share the canonical invitation address. */
function currentUrl() {
  return siteMeta.url;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older in-app browsers: legacy copy path.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

/** Share (Web Share API → WhatsApp / copy-link fallback) and Replay. */
export default function ClosingActions() {
  const { replay } = useExperience();
  const [fallback, setFallback] = useState<Fallback>(null);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const onShare = async () => {
    const url = currentUrl();
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: siteMeta.title, text: siteMeta.shareText, url });
        return;
      } catch (error) {
        if ((error as DOMException).name === "AbortError") return; // guest cancelled
      }
    }
    setFallback({ url, copied: false });
  };

  const onCopy = async () => {
    if (!fallback) return;
    const ok = await copyText(fallback.url);
    setFallback({ ...fallback, copied: ok });
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setFallback((f) => (f ? { ...f, copied: false } : f)), 2500);
  };

  const whatsappHref = fallback ? `https://wa.me/?text=${encodeURIComponent(`${siteMeta.shareText}\n${fallback.url}`)}` : undefined;

  return (
    <div className="mx-auto mt-8 grid max-w-[17rem] gap-3">
      <button type="button" className="action action--solid" onClick={onShare} aria-expanded={fallback ? true : undefined}>
        <Share2 size={17} aria-hidden="true" />
        Share Invitation
      </button>

      {fallback && (
        <div className="grid gap-1" role="group" aria-label="Share options">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center justify-center text-maroon">
            Share on WhatsApp
          </a>
          <button type="button" className="text-link inline-flex items-center justify-center gap-2 text-maroon" onClick={onCopy}>
            {fallback.copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {fallback.copied ? "Link copied" : "Copy invitation link"}
          </button>
          <p className="sr-only" aria-live="polite">
            {fallback.copied ? "Invitation link copied to clipboard" : ""}
          </p>
        </div>
      )}

      <button type="button" className="action" onClick={replay}>
        <RotateCcw size={16} aria-hidden="true" />
        Replay Experience
      </button>
    </div>
  );
}
