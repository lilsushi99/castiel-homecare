"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause, Film } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
export function ExpectationsVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const quiet = useReducedMotion();
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (video.error) {
      setMissing(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !quiet) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [quiet, missing]);
  return (
    <div className="expectations-video">
      {missing ? (
        <div className="video-missing">
          <Film size={38} strokeWidth={1} />
          <h3>A look at the work</h3>
          <p>
            Video placeholder. Add the licensed Pexels clip as
            <br />
            <code>public/videos/expectations.mp4</code>.
          </p>
          <a
            href="https://www.pexels.com/video/people-cleaning-a-house-6195513/"
            target="_blank"
            rel="noreferrer"
          >
            View the selected Pexels video
          </a>
          <p className="video-replacement-note">
            Download unavailable in this preview environment.
          </p>
        </div>
      ) : (
        <>
          <video
            ref={ref}
            src="/videos/expectations.mp4"
            poster="/images/editorial/cleaning-care.jpg"
            muted={muted}
            loop
            playsInline
            preload="metadata"
            onError={() => setMissing(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="Cleaners caring for a home"
          >
            <track
              kind="captions"
              src="/videos/expectations.vtt"
              srcLang="en"
              label="English"
              default
            />
          </video>
          <div className="video-controls">
            <button
              aria-label={
                playing ? "Pause expectations video" : "Play expectations video"
              }
              onClick={() => {
                if (playing) ref.current?.pause();
                else ref.current?.play().catch(() => {});
              }}
            >
              {playing ? <Pause size={19} /> : <Play size={19} />}
            </button>
            <button
              aria-label={
                muted ? "Unmute expectations video" : "Mute expectations video"
              }
              onClick={() => setMuted(!muted)}
            >
              {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
              <span>{muted ? "Sound off" : "Sound on"}</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
