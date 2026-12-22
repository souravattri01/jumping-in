'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

const options = [
  { slug:'/indiashighestbungeejumping', name:'India’s Highest Bungee Jump', price:'₹5,499', inclusion:'230 metres · Video included', category:'Bungee' },
  { slug:'/experiences/55-metre-bungee-jump', name:'Bungee Jumping in Rishikesh', price:'₹2,200 solo · ₹3,999 couple', inclusion:'55 metres · Free DSLR video', category:'Bungee' },
  { slug:'/experiences/freestyle-bungee-jump', name:'Freestyle Bungee Jumping', price:'₹1,999', inclusion:'160 feet · Free drone video', category:'Bungee' },
  { slug:'/experiences/rafting/12-km', name:'12 KM River Rafting', price:'₹1,190', inclusion:'Brahmpuri to Neem Beach', category:'Rafting' },
  { slug:'/experiences/rafting/16-km', name:'16 KM River Rafting', price:'₹1,490', inclusion:'Shivpuri to Neem Beach', category:'Rafting' },
  { slug:'/experiences/rafting/26-km', name:'26 KM River Rafting', price:'₹2,390', inclusion:'Marine Drive to Neem Beach', category:'Rafting' },
  { slug:'/experiences/bungee-rafting-combo', name:'Bungee + Rafting Combo', price:'₹3,999', inclusion:'55-metre bungee + 16 km rafting', category:'Combo' },
];

export default function ExperienceChooser() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return options;
    return options.filter(item => [item.name, item.category, item.inclusion].some(value => value.toLowerCase().includes(term)));
  }, [query]);

  return (
    <div className="experience-chooser">
      <div className="hero-search-wrap">
        <span className="search-symbol" aria-hidden="true">⌕</span>
        <input
          className="hero-search-input"
          type="search"
          value={query}
          placeholder="Search bungee, rafting, combo..."
          aria-label="Search adventure experiences"
          aria-expanded={open}
          aria-controls="experience-search-results"
          onFocus={() => setOpen(true)}
          onChange={event => { setQuery(event.target.value); setOpen(true); }}
        />
        {query && <button className="chooser-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}
        <button className="chooser-action" type="button" onClick={() => setOpen(value => !value)}>{open ? 'Close' : 'Explore'}</button>
      </div>

      {open && (
        <div className="experience-options" id="experience-search-results" role="listbox" aria-label="Adventure experiences">
          <div className="options-heading"><span>{query.trim() ? 'SEARCH RESULTS' : 'EXPLORE EXPERIENCES'}</span><small>{filtered.length} {filtered.length === 1 ? 'RESULT' : 'RESULTS'}</small></div>
          {filtered.length ? filtered.map((item, index) => (
            <Link className="experience-option" role="option" aria-selected={false} key={item.slug} href={item.slug} onClick={() => { setOpen(false); setQuery(''); }}>
              <span className="option-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="option-copy"><strong>{item.name}</strong><small>{item.inclusion}</small></span>
              <strong className="option-price">{item.price}</strong>
              <span className="option-arrow">↗</span>
            </Link>
          )) : <p className="chooser-empty">No matching experience. Try “bungee” or “rafting”.</p>}
        </div>
      )}
    </div>
  );
}
