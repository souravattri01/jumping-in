'use client';

import { useEffect, useRef, useState } from 'react';

const clips = [
  { src:'/images/videos/AQNl-_UAOVXlWDu33p2UniCkNcug5xpwBaX1QejdSS6tM-9pWr67-YJO2ZWlHTo5Bk0G1YpdXqwptSvNc-tQ7jDtSYpG9d5ePgSeVi0.mp4', title:'The moment before the leap', tag:'BUNGEE' },
  { src:'/images/videos/Video-35363.mp4', title:'Together on the Ganga', tag:'RAFTING' },
  { src:'/images/videos/Video-56324.mp4', title:'A day at Shivpuri', tag:'THE EXPERIENCE' },
  { src:'/images/videos/Video-58328.mp4', title:'Ready for the rush', tag:'BUNGEE' },
];

export default function ReelGallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number[]>([]);
  const [soundOn, setSoundOn] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries[0]?.isIntersecting;
      if (visible) {
        refs.current.forEach((video, index) => {
          if (!video) return;
          video.muted = true;
          void video.play().then(() => {
            setPlaying(current => current.includes(index) ? current : [...current, index]);
          }).catch(() => {
            setPlaying(current => current.filter(item => item !== index));
          });
        });
        setSoundOn(null);
      } else {
        refs.current.forEach(video => video?.pause());
        setPlaying([]);
        refs.current.forEach(video => { if (video) video.muted = true; });
        setSoundOn(null);
      }
    }, { threshold: 0.18 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  async function togglePlayback(index: number) {
    const video = refs.current[index];
    if (!video) return;
    if (!video.paused) {
      video.pause();
      setPlaying(current => current.filter(item => item !== index));
      if (soundOn === index) setSoundOn(null);
      return;
    }
    try {
      await video.play();
      setPlaying(current => current.includes(index) ? current : [...current, index]);
    } catch {
      setPlaying(current => current.filter(item => item !== index));
    }
  }

  function toggleSound(index: number) {
    const selected = refs.current[index];
    if (!selected) return;
    const enable = soundOn !== index;
    refs.current.forEach((video, i) => {
      if (!video) return;
      video.muted = !(enable && i === index);
    });
    setSoundOn(enable ? index : null);
  }

  return (
    <section className="reel-gallery-section" id="reel-gallery" ref={sectionRef}>
      <div className="reel-gallery-shell">
        <div className="reel-gallery-intro">
          <div><span>JUMPING.IN · RISHIKESH</span><h2>Real adventures.<br/><em>Real reactions.</em></h2></div>
          <p>A little glimpse of the people, the places and the moments that make a day in Rishikesh unforgettable.</p>
        </div>
        <div className="reel-gallery-collage">
          {clips.map((clip, index) => (
            <article className={`reel-tile reel-tile-${index + 1} ${playing.includes(index) ? 'is-playing' : ''}`} key={clip.src}>
              <video
                ref={el => { refs.current[index] = el; }}
                src={clip.src}
                playsInline
                muted
                loop
                preload="metadata"
                onPlay={() => setPlaying(current => current.includes(index) ? current : [...current, index])}
                onPause={() => setPlaying(current => current.filter(item => item !== index))}
              />
              <div className="reel-tile-shade">
                <span className="reel-tile-tag">{clip.tag}</span>
                <div className="reel-tile-controls">
                  <button type="button" onClick={() => toggleSound(index)} aria-label={soundOn === index ? 'Mute video' : 'Turn sound on'} aria-pressed={soundOn === index} className="reel-sound-button">
                    {soundOn === index ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Z"/><path d="M16 9l5 6m0-6-5 6"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Z"/><path d="M16 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/></svg>}
                  </button>
                  <button type="button" onClick={() => togglePlayback(index)} aria-label={playing.includes(index) ? 'Pause video' : 'Play video'}><span className={playing.includes(index) ? 'reel-control-pause' : 'reel-control-play'} aria-hidden="true" /></button>
                </div>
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
