"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Music2, VolumeX } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { wedding } from "@/data/wedding";

export type MusicApi = {
  /** Attempts playback; if sound is blocked, it starts on the first tap. */
  start: () => void;
};

type Status = "idle" | "playing" | "blocked" | "error";

type Props = {
  ref?: Ref<MusicApi>;
  /** Public path of the song, or null when no authorised file is present. */
  src: string | null;
  visible: boolean;
};

/**
 * Background music with a small circular mute control.
 *
 * Renders nothing (and requests nothing) while `src` is null — the page
 * passes it only when public/audio/bol-halke-halke.mp3 actually exists.
 * If the file fails to load, the control hides itself. Playback is attempted
 * as the curtain opens; mobile browsers usually block sound without a tap,
 * so it then starts on the guest's first tap (or via this control). It fades
 * in, loops, and pauses while the tab is hidden (e.g. back to WhatsApp).
 */
export default function MusicControl({ ref, src, visible }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [muted, setMuted] = useState(false);

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    gsap.killTweensOf(audio);
    // Start from the configured passage on first play (wedding.music.startAt).
    if (audio.currentTime < wedding.music.startAt) audio.currentTime = wedding.music.startAt;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setStatus("playing");
        // Volume is read-only on iOS; the fade simply has no effect there.
        gsap.to(audio, { volume: 0.6, duration: 3, ease: "sine.inOut" });
      })
      .catch(() => setStatus("blocked"));
  };

  useImperativeHandle(ref, () => ({
    start: () => {
      if (status === "playing" || status === "error") return;
      play();
    },
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
  }, [muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || status !== "playing") return;
    const onVisibility = () => {
      if (document.hidden) audio.pause();
      else audio.play().catch(() => setStatus("blocked"));
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [status]);

  // Autoplay with sound was blocked: start on the guest's first tap or key.
  useEffect(() => {
    if (status !== "blocked") return;
    const unlock = () => {
      cleanup();
      play();
    };
    const cleanup = () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return cleanup;
  }, [status]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) gsap.killTweensOf(audio);
    };
  }, []);

  if (!src || status === "error") return null;

  const isPlaying = status === "playing" && !muted;
  const label = status === "playing" ? (muted ? "Unmute music" : "Mute music") : "Play music";

  const onToggle = () => {
    if (status !== "playing") play();
    else setMuted((m) => !m);
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" onError={() => setStatus("error")} />
      {visible && (
        <button type="button" className="music-toggle" onClick={onToggle} aria-label={label} aria-pressed={isPlaying}>
          {isPlaying ? <Music2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
