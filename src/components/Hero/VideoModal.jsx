import { useEffect, useRef } from "react";
import "./Hero.css";
import heroVideo from "../../assets/vedio/Hey.mp4";

// Single, easily-replaceable video source.
// Overridden by the backend API's hero.videoUrl when one is provided.
const DEFAULT_VIDEO_URL = heroVideo;

const VideoModal = ({ open, onClose, videoUrl = DEFAULT_VIDEO_URL }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    // Capture the video element so cleanup never touches a stale ref.
    const videoElement = videoRef.current;

    // Lock page scroll while the modal is open, and close on Escape.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      // Stop audio/video so nothing keeps playing after the modal closes.
      if (videoElement) {
        videoElement.pause();
        videoElement.removeAttribute("src");
        videoElement.load();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="video-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="MetaTech showreel video"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="video-modal-panel relative w-full max-w-[1000px] overflow-hidden rounded-2xl bg-black shadow-2xl">
        <button
          type="button"
          aria-label="Close video"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>

        <div className="relative aspect-video w-full">
          <video
            ref={videoRef}
            src={videoUrl}
            className="h-full w-full object-cover"
            controls
            autoPlay
            playsInline
            muted={false}
          />
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
