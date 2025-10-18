"use client";
// Enhanced video scroll component with smooth interpolation and scroll end detection
// Handles video playback synchronized with page scroll position
import { useRef, useEffect, useState } from "react";

interface VideoScrollProps {
  onScrollEnd?: () => void;
}

const VideoScroll = ({ onScrollEnd }: VideoScrollProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTime = useRef(0);
  const rafId = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const hasCalledScrollEnd = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoaded = () => setReady(true);
    const onWaiting = () => setBuffering(true);
    const onPlaying = () => setBuffering(false);

    video.addEventListener("loadedmetadata", onLoaded);
    video.addEventListener("canplay", onLoaded);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", onPlaying);

    return () => {
      video.removeEventListener("loadedmetadata", onLoaded);
      video.removeEventListener("canplay", onLoaded);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", onPlaying);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollFraction = Math.min(scrollTop / docHeight, 1);
      const video = videoRef.current;
      if (video && video.duration) {
        targetTime.current = scrollFraction * video.duration;
      }
    };

    const smoothUpdate = () => {
      const video = videoRef.current;
      if (video && video.duration) {
        const lerpFactor = 0.35;
        let diff = targetTime.current - video.currentTime;
        if (Math.abs(diff) > 0.001) {
          video.currentTime += diff * lerpFactor;
        }
        video.currentTime = Math.max(0, Math.min(video.currentTime, video.duration));
        if (Math.abs(diff) < 0.005) {
          video.currentTime = targetTime.current;
        }
        if (onScrollEnd && !hasCalledScrollEnd.current && video.currentTime >= video.duration - 0.1) {
          onScrollEnd();
          hasCalledScrollEnd.current = true;
        }
        if (video.currentTime < video.duration - 0.1) {
          hasCalledScrollEnd.current = false;
        }
      }
      rafId.current = requestAnimationFrame(smoothUpdate);
    };

    window.addEventListener("scroll", handleScroll);
    rafId.current = requestAnimationFrame(smoothUpdate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [ready, onScrollEnd]);

  return (
    <>
      {(!ready || buffering) && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "#000",
            color: "#fff",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {buffering ? "Buffering video..." : "Loading video..."}
        </div>
      )}
      <div className="video-bg-wrapper">
        <video
          ref={videoRef}
          src="/good-one8.mp4"
          className="scroll-video"
          muted
          playsInline
          controls={false}
          preload="auto"
        />
      </div>
    </>
  );
};

export default VideoScroll; 