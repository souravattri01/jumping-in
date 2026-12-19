'use client';

import { useRef, useState } from 'react';

const clips = [
  { src:'/images/videos/AQNl-_UAOVXlWDu33p2UniCkNcug5xpwBaX1QejdSS6tM-9pWr67-YJO2ZWlHTo5Bk0G1YpdXqwptSvNc-tQ7jDtSYpG9d5ePgSeVi0.mp4', title:'Moments that stay', category:'THE EXPERIENCE', number:'01' },
  { src:'/images/videos/Video-35363.mp4', title:'The river brings us together', category:'RIVER RAFTING', number:'02' },
  { src:'/images/videos/Video-56324.mp4', title:'A day above the ordinary', category:'RISHIKESH', number:'03' },
  { src:'/images/videos/Video-58328.mp4', title:'Take the leap', category:'BUNGEE JUMPING', number:'04' },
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
      <div className="reel-gallery-inner">
        <div className="reel-gallery-topline"><span>JUMPING.IN · MOMENTS IN MOTION</span><span className="reel-gallery-count">01 — 04</span></div>
        <div className="reel-gallery-heading">
          <div><span className="reel-gallery-kicker">MORE THAN JUST THE ADRENALINE</span><h2>Some moments<br/><em>stay with you.</em></h2></div>
          <p>From the first deep breath to the rush that follows. Take a look at the experiences waiting in Rishikesh.</p>
        </div>
        <div className="reel-gallery-viewport">
          <div className="reel-gallery-track">
            {clips.map((clip, index) => (
              <article className={`${index === 0 ? 'reel-gallery-card reel-gallery-featured' : 'reel-gallery-card reel-gallery-secondary'} ${playing === index ? 'is-playing' : ''}`} key={clip.number}>
                <div className="reel-gallery-frame">
                  <video ref={el => { refs.current[index] = el; }} src={clip.src} playsInline preload="metadata" onEnded={() => setPlaying(null)} />
                  <div className="reel-gallery-overlay">
                    <button type="button" className="reel-gallery-play" onClick={() => toggle(index)} aria-label={playing === index ? 'Pause video' : 'Play video'}>{playing === index ? 'Ⅱ' : '▶'}</button>
                    {index === 0 && <><span className="reel-gallery-category">{clip.category}</span><span className="reel-gallery-video-title">{clip.title}</span></>}
                  </div>
                </div>
                {index !== 0 && <div className="reel-gallery-secondary-copy"><span>{clip.category}</span><strong>{clip.title}</strong><small>WATCH VIDEO <b>↗</b></small></div>}
                {index === 0 && <div className="reel-gallery-card-foot"><span>FEATURED MOMENT</span><span>01 / 04</span></div>}
              </article>
            ))}
          </div>
        </div>
        <div className="reel-gallery-bottom"><span>REAL PEOPLE. REAL ADVENTURE. RISHIKESH.</span><span>SCROLL TO EXPLORE <b>→</b></span></div>
      </div>
    </section>
  );
}
