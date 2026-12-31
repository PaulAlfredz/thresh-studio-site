'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import BrandTile from './BrandTile';
import SoonTile from './SoonTile';

// "What we do" rows. Hovering a row fans out the case studies in that category
// as small overlapping cards; each card opens its study. On touch screens a tap
// opens the fan and a second tap on a card opens the study.
export default function WhatWeDo({ rows, projects }) {
  const [open, setOpen] = useState(-1);
  const [fine, setFine] = useState(true);
  useEffect(() => setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches), []);

  return (
    <div className="wwd" onMouseLeave={() => fine && setOpen(-1)}>
      {rows.map(([t, d], i) => {
        const list = projects.filter((p) => p.tags.includes(t)).slice(0, 3);
        const on = open === i;
        return (
          <div
            className={`row wwd-row${on ? ' on' : ''}`}
            key={t}
            onMouseEnter={() => fine && setOpen(i)}
            onClick={() => !fine && setOpen(on ? -1 : i)}
          >
            <p className="t">
              <Link href={`/work?filter=${t}`} className="wwd-t">{t}</Link>
              <span className="wwd-n mono">{list.length ? String(list.length).padStart(2, '0') : ''}</span>
            </p>
            <p className="d">{d}</p>
            {list.length > 0 && (
              <div className="wwd-fan" aria-hidden={!on}>
                {list.map((p, k) => {
                  const inner = p.soon
                    ? <SoonTile name={p.client} cover={p.cover} alt={p.coverAlt} small />
                    : <>
                        {p.cover
                          ? <img src={p.cover} alt="" loading="lazy" decoding="async" />
                          : <BrandTile width={110} />}
                        <span className="wwd-cap">{p.client === '[Client]' ? p.kind : p.client}</span>
                      </>;
                  const style = { '--k': k, '--n': list.length };
                  return p.soon
                    ? <div key={p.slug} className="wwd-card soon" style={style}>{inner}</div>
                    : <Link key={p.slug} href={`/work/${p.slug}`} className="wwd-card" data-cursor="view" tabIndex={on ? 0 : -1} style={style}>{inner}</Link>;
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
