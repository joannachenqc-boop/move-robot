import { useEffect, useRef } from "react";

const SENSITIVITY = 0.8;
const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4";

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const seekingRef = useRef<boolean>(false);

  const performSeek = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const t = Math.max(0, Math.min(video.duration, targetTimeRef.current));
    seekingRef.current = true;
    try {
      video.currentTime = t;
    } catch {
      seekingRef.current = false;
    }
  };

  const handleSeeked = () => {
    seekingRef.current = false;
    const video = videoRef.current;
    if (!video) return;
    if (Math.abs(targetTimeRef.current - video.currentTime) > 0.02) {
      performSeek();
    }
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = e.clientX;
        return;
      }
      const currentX = e.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }
      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;
      const timeDelta = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + timeDelta)
      );
      if (!seekingRef.current) {
        performSeek();
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <video
      ref={videoRef}
      onSeeked={handleSeeked}
      onLoadedMetadata={() => {
        const video = videoRef.current;
        if (video) targetTimeRef.current = video.currentTime;
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "70% center",
      }}
      muted
      playsInline
      preload="auto"
      src={VIDEO_URL}
    />
  );
}
