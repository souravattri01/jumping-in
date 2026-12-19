'use client';

import { useRef, useState } from 'react';

const clips = [
  { src:'/images/videos/AQNl-_UAOVXlWDu33p2UniCkNcug5xpwBaX1QejdSS6tM-9pWr67-YJO2ZWlHTo5Bk0G1YpdXqwptSvNc-tQ7jDtSYpG9d5ePgSeVi0.mp4', title:'The moment before the leap', tag:'BUNGEE' },
  { src:'/images/videos/Video-35363.mp4', title:'Together on the Ganga', tag:'RAFTING' },
  { src:'/images/videos/Video-56324.mp4', title:'A day at Shivpuri', tag:'THE EXPERIENCE' },
  { src:'/images/videos/Video-58328.mp4', title:'Ready for the rush', tag:'BUNGEE' },
];

export default function ReelGallery() {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);

  async function toggle(index: number) {
    const current = refs.current[index];
    if (!current) return;
    if (playing === index) {
      current.pause();
      setPlaying(null);
      return;
    }
    refs.current.forEach((video, i) => { if (video && i !== index) video.pause(); });
    try {
      await current.play();
      setPlaying(index);
    } catch {
      setPlaying(null);
    }
  }

  return (
    <section className="reel-gallery-section" id="reel-gallery">
      <div className="reel-gallery-shell">
        <div className="reel-gallery-intro">
          <div><span>JUMPING.IN · RISHIKESH</span><h2>Real adventures.<br/><em>Real reactions.</em></h2></div>
          <p>A little glimpse of the people, the places and the moments that make a day in Rishikesh unforgettable.</p>
        </div>
        <div className="reel-gallery-collage">
          {clips.map((clip, index) => (
            <article className={`reel-tile reel-tile-${index + 1} ${playing === index ? 'is-playing' : ''}`} key={clip.src}>
              <video ref={el => { refs.current[index] = el; }} src={clip.src} playsInline preload="metadata" onEnded={() => setPlaying(null)} />
              <div className="reel-tile-shade">
                <span className="reel-tile-tag">{clip.tag}</span>
                <button type="button" onClick={() => toggle(index)} aria-label={playing === index ? 'Pause video' : 'Play video'}><span className={playing === index ? 'reel-control-pause' : 'reel-control-play'} aria-hidden="true" /></button>
                <strong>{clip.title}</strong>
              </div>
            </article>
          ))}
          <div className="reel-gallery-social">
            <span className="reel-gallery-social-mark">◎</span>
            <div><strong>Follow @jumping.in</strong><small>More adventure moments on Instagram</small></div>
            <a href="https://www.instagram.com/jumping.in/" target="_blank" rel="noopener noreferrer" aria-label="Follow Jumping.in on Instagram">FOLLOW US</a>
          </div>
        </div>
      </div>
    </section>
  );
}
