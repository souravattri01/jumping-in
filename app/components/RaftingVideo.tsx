'use client';

import { useRef, useState } from 'react';

export default function RaftingVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  async function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      try {
        await video.play();
        setMuted(false);
      } catch {
        video.muted = true;
        setMuted(true);
      }
      return;
    }
    setMuted(true);
  }

  return (
    <>
      <video
        ref={videoRef}
        className="premium-rafting-video"
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="metadata"
        poster="/images/16%20km.png"
        aria-label="Vertical video of premium river rafting on the Ganga in Rishikesh"
      >
        <source src="/images/videos/Rafting%20Video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <button
        type="button"
        className="rafting-video-sound"
        onClick={toggleSound}
        aria-pressed={!muted}
        aria-label={muted ? 'Turn video sound on' : 'Turn video sound off'}
        title={muted ? 'Sound off — click to turn on' : 'Sound on — click to mute'}
      >
        <span className="rafting-video-sound-glyph" aria-hidden="true">{muted ? '◖×' : '◖))'}</span>
      </button>
    </>
  );
}
