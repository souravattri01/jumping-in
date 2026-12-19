'use client';

import { useState } from 'react';
import Link from 'next/link';

const options = [
  { slug:'230-metre-bungee-jump', name:'230-Metre Bungee', price:'₹5,499', inclusion:'Video included', intro:'For the ones ready to take on a bigger leap.', tag:'THE BIG LEAP', number:'01' },
  { slug:'55-metre-bungee-jump', name:'55-Metre Bungee', price:'₹1,999', inclusion:'Free DSLR video', intro:'A first leap. A lasting memory.', tag:'YOUR FIRST LEAP', number:'02' },
];

export default function ExperienceChooser() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof options)[number] | null>(null);

  return (
    <div className="experience-chooser">
      <button className="hero-search" type="button" aria-expanded={open} aria-haspopup="listbox" onClick={() => { setOpen(!open); setSelected(null); }}>
        <span className="search-symbol">⌕</span>
        <span>Choose your bungee experience</span>
        <span className="chooser-action">{open ? 'Close' : 'Explore'} <b>{open ? '×' : '↗'}</b></span>
      </button>

      {open && (
        <div className="experience-options" role="listbox" aria-label="Choose a bungee experience">
          <div className="options-heading"><span>CHOOSE YOUR LEAP</span><small>2 EXPERIENCES</small></div>
          {options.map(item => (
            <button className="experience-option" type="button" role="option" aria-selected={false} key={item.slug} onClick={() => { setSelected(item); setOpen(false); }}>
              <span className="option-number">{item.number}</span>
              <span className="option-copy"><strong>{item.name}</strong><small>{item.inclusion}</small></span>
              <strong className="option-price">{item.price}</strong>
              <span className="option-arrow">↗</span>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="experience-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section className="experience-modal" role="dialog" aria-modal="true" aria-labelledby="experience-modal-title">
            <button className="modal-close" type="button" aria-label="Close experience details" onClick={() => setSelected(null)}>×</button>
            <span className="eyebrow">JUMPING.IN · {selected.tag}</span>
            <div className="modal-number">{selected.number}</div>
            <h2 id="experience-modal-title">{selected.name}</h2>
            <p className="modal-intro">{selected.intro}</p>
            <div className="modal-price-row"><strong>{selected.price}</strong><span>PACKAGE PRICE</span></div>
            <div className="modal-inclusion"><span>✓</span>{selected.inclusion}</div>
            <p className="modal-note">Final activity availability and booking terms are confirmed by the booking team.</p>
            <div className="modal-actions">
              <Link className="modal-primary" href={'/experiences/' + selected.slug}>View experience <span>↗</span></Link>
              <Link className="modal-secondary" href={'/book?experience=' + selected.slug}>Request this jump</Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
