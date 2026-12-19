'use client';

import { useState } from 'react';
import Link from 'next/link';

const options = [
  { slug:'230-metre-bungee-jump', name:'230-Metre Bungee', price:'₹5,499', inclusion:'Video included', number:'01' },
  { slug:'55-metre-bungee-jump', name:'Bungee Jumping in Rishikesh', price:'₹2,200 solo · ₹3,999 couple', inclusion:'165 ft · Free DSLR video', number:'02' },
];

export default function ExperienceChooser() {
  const [open, setOpen] = useState(false);

  return (
    <div className="experience-chooser">
      <button className="hero-search" type="button" aria-expanded={open} aria-haspopup="listbox" onClick={() => setOpen(value => !value)}>
        <span className="search-symbol">⌕</span>
        <span>Choose your bungee experience</span>
        <span className="chooser-action">{open ? 'Close' : 'Explore'} <b>{open ? '×' : '↗'}</b></span>
      </button>

      {open && (
        <div className="experience-options" role="listbox" aria-label="Choose a bungee experience">
          <div className="options-heading"><span>CHOOSE YOUR LEAP</span><small>2 EXPERIENCES</small></div>
          {options.map(item => (
            <Link className="experience-option" role="option" aria-selected={false} key={item.slug} href={'/experiences/' + item.slug} onClick={() => setOpen(false)}>
              <span className="option-number">{item.number}</span>
              <span className="option-copy"><strong>{item.name}</strong><small>{item.inclusion}</small></span>
              <strong className="option-price">{item.price}</strong>
              <span className="option-arrow">↗</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
