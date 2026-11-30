"use client";

import React, { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Floating Music Player that strictly obeys browser autoplay policy:
 * - Never autoplays before explicit user interaction (opening the envelope or clicking Play).
 * - Uses HTML5 <audio loop> when a custom MP3/audio URL is set.
 * - Falls back to a soft Web Audio API ambient romantic piano arpeggio when no custom MP3 is configured.
 */
import type { ThemeVariant } from "./CountdownTimer";

export function FloatingMusicPlayer({
  musicUrl,
  musicTitle,
  musicArtist,
  shouldStart,
  variant = "classic",
}: {
  musicUrl: string | null;
  musicTitle: string | null;
  musicArtist?: string | null;
  shouldStart: boolean;
  variant?: ThemeVariant;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const stopSynth = () => {
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      void audioCtxRef.current.suspend();
    }
  };

  const startSynth = async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    // Gentle romantic Fmaj7 / Cmaj7 / Dm7 / Gsus4 piano-like arpeggio
    const notes = [261.63, 329.63, 392.0, 493.88, 349.23, 440.0, 523.25, 392.0];
    let step = 0;

    const playNote = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== "running") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      step += 1;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.3);
    };

    playNote();
    if (!synthTimerRef.current) {
      synthTimerRef.current = setInterval(playNote, 1350);
    }
  };

  const startPlayback = async () => {
    try {
      if (musicUrl && audioRef.current) {
        await audioRef.current.play();
      } else {
        await startSynth();
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  };

  useEffect(() => {
    if (shouldStart) {
      void startPlayback();
    }
    // Reason: startPlayback is intentionally omitted — including it would
    // retrigger playback whenever the callback identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldStart]);

  useEffect(() => {
    return () => {
      if (synthTimerRef.current) clearInterval(synthTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      {musicUrl && (
        <audio ref={audioRef} src={musicUrl} loop preload="none" />
      )}

      <div
        className={cn(
          "flex items-center gap-2.5 rounded-full border p-1.5 shadow-editorial backdrop-blur-md transition-all duration-300",
          variant === "classic" &&
            "border-soft-gold/40 bg-ivory/95 text-dark-brown",
          variant === "blossom" &&
            "border-dusty-rose/45 bg-[#FFF9F8]/95 text-[#543E3E]",
          variant === "minimalist" &&
            "border-neutral-300 bg-white/95 text-neutral-900",
          variant === "javanese" &&
            "border-[#D4AF37]/50 bg-[#241A12]/95 text-[#F5ECD7]",
          variant === "emerald" &&
            "border-[#C7A562]/50 bg-[#14332B]/95 text-[#F4F8F6]",
          variant === "botanical" &&
            "border-[#5A6E58]/40 bg-[#F6F4EE]/95 text-[#2E352D]",
          variant === "sundanese" &&
            "border-[#C9A227]/50 bg-[#3A0B0B]/95 text-[#F7EFE3]",
          variant === "beach" &&
            "border-[#1F5F6B]/40 bg-white/95 text-[#23414A]",
          variant === "luxury" &&
            "border-[#C6A15B]/50 bg-[#17171B]/95 text-[#F2EDE3]",
          variant === "boho" &&
            "border-[#B4663A]/45 bg-[#FBF6EE]/95 text-[#3E2F23]",
          variant === "batak" &&
            "border-[#8B1E1E]/45 bg-[#FBF5EC]/95 text-[#1A1210]"
        )}
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full transition-transform active:scale-95",
            variant === "classic" && "bg-dark-brown text-ivory",
            variant === "blossom" && "bg-dusty-rose-dark text-white",
            variant === "minimalist" && "bg-neutral-900 text-white",
            variant === "javanese" && "bg-[#D4AF37] text-[#1B140E]",
            variant === "emerald" && "bg-[#C7A562] text-[#14332B]",
            variant === "botanical" && "bg-[#5A6E58] text-[#F6F4EE]",
            variant === "sundanese" && "bg-[#C9A227] text-[#2E0D0D]",
            variant === "beach" && "bg-[#1F5F6B] text-white",
            variant === "luxury" && "bg-[#C6A15B] text-[#0D0D0F]",
            variant === "boho" && "bg-[#B4663A] text-white",
            variant === "batak" && "bg-[#8B1E1E] text-white"
          )}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="ml-0.5 h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-2 pr-3 text-left"
        >
          <div
            className={cn(
              expanded ? "max-w-none" : "max-w-[220px] sm:max-w-[280px]"
            )}
          >
            <p
              title={musicTitle ?? undefined}
              className={cn(
                "text-xs font-medium leading-tight",
                expanded ? "whitespace-normal" : "truncate"
              )}
            >
              {musicTitle || "Wedding Instrumental"}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] opacity-70">
              {isPlaying ? (
                <>
                  <Volume2 className="h-2.5 w-2.5 animate-pulse" />
                  <span>Sedang diputar</span>
                </>
              ) : (
                <>
                  <Music2 className="h-2.5 w-2.5" />
                  <span>{expanded && musicArtist ? musicArtist : "Musik dijeda"}</span>
                </>
              )}
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
