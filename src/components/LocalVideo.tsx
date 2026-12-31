"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
export type VideoName = "intro" | "expectations" | "company";
const posters: Record<VideoName, string> = {
  intro: "/images/editorial/cleaner-home.jpg",
  expectations: "/images/editorial/cleaning-care.jpg",
  company: "/images/editorial/home-4.jpg",
};
export function LocalVideo({
  name,
  label,
  compact = false,
}: {
  name: VideoName;
  label: string;
  compact?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const manualPause = useRef(false);
  const quiet = useReducedMotion();
  useEffect(() => {
    const video = ref.current;
    if (!video || missing) return;
    if (video.error) {
      setMissing(true);
      return;
    }
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !quiet && !manualPause.current)
        void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [quiet, missing]);
  return (
    <div
      className={`local-video ${compact ? "local-video-compact" : ""}`}
      data-video={name}
    >
      {missing ? (
        <div className="video-missing">
          <Image
            src={posters[name]}
            fill
            sizes="(max-width: 760px) 100vw, 900px"
            alt=""
          />
          <div>
            <strong>Video unavailable</strong>
            {!compact && (
              <>
                <p>Add the licensed H.264 MP4 at</p>
                <code>public/videos/{name}.mp4</code>
                <p>No video file is bundled yet.</p>
              </>
            )}
          </div>
        </div>
      ) : (
        <>
          <video
            ref={ref}
            src={`/videos/${name}.mp4`}
            poster={posters[name]}
            muted={muted}
            playsInline
            loop
            autoPlay={!quiet}
            controls={!compact}
            preload="metadata"
            onError={() => setMissing(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label={label}
          >
            <track
              kind="captions"
              src={`/videos/${name}.vtt`}
              srcLang="en"
              label="English"
              default
            />
          </video>
          {!compact && (
            <div className="video-controls">
              <button
                type="button"
                aria-label={`${playing ? "Pause" : "Play"} ${name} video`}
                onClick={() => {
                  const video = ref.current;
                  if (!video) return;
                  manualPause.current = playing;
                  if (playing) video.pause();
                  else void video.play().catch(() => {});
                }}
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button
                type="button"
                aria-label={`${muted ? "Unmute" : "Mute"} ${name} video`}
                onClick={() => setMuted((v) => !v)}
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                <span>{muted ? "Sound off" : "Sound on"}</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
