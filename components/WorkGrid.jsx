'use client';
import { useEffect, useState } from 'react';
import ProjectCard from './ProjectCard';

export default function WorkGrid({ projects, filters }) {
  const [f, setF] = useState('All');
  // /work?filter=Motion opens with that filter on (links from the home page rows)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('filter');
    if (q && filters.includes(q)) setF(q);
  }, [filters]);
  const list = f === 'All' ? projects : projects.filter((p) => p.tags.includes(f));
  return (
    <>
      <div className="sec-head" style={{ alignItems: 'center', paddingBottom: 24, marginBottom: 48 }}>
        <div className="chips" role="group" aria-label="Filter work">
          {['All', ...filters].map((t) => (
            <button key={t} type="button" className="chip" aria-pressed={f === t} onClick={() => setF(t)}>{t}</button>
          ))}
        </div>
        <p className="mono muted" style={{ margin: 0 }} aria-live="polite">{list.length} projects</p>
      </div>
      <div className="grid2 work">
        {list.map((p) => <ProjectCard key={p.slug} p={p} className="in" />)}
      </div>
    </>
  );
}
