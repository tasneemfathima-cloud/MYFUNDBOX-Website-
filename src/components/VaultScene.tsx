import React from 'react';
import type { TrackStop } from '../data/homeRedesignContent';

/*
 * Copper Vault 3D scenes (2026-12-10 theme). Pure CSS 3D; styles live in index.css under
 * "Copper Vault: 3D scenes". Both are decorative and aria-hidden: the stack only repeats
 * words already on the page (the revenue track below it), and the orbit carries no text.
 */

export interface VaultLayer {
  label: string;
  title: string;
  status: string;
  tone?: 'bad' | 'hot';
}

/** Homepage hero: the order's stops as glass layers floating in a slowly turning stack. */
export function VaultStack({ layers }: { layers: VaultLayer[] }) {
  return (
    <div className="vault-scene" aria-hidden="true">
      <div className="vault-stage">
        <div className="vault-ring" />
        <div className="vault-ring vault-ring-2" />
        <div className="vault-spin">
          <div className="vault-coin" />
        </div>
        {layers.map((l, i) => (
          <div key={l.title} className={`vault-layer vault-layer-${i}${l.tone ? ` is-${l.tone}` : ''}`}>
            <span className="vault-layer-label">{l.label}</span>
            <span className="vault-layer-title">{l.title}</span>
            <span className="vault-layer-pill">{l.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Builds the hero layers from the revenue track's own stops (no new copy). */
export function layersFromTrack(stops: TrackStop[]): VaultLayer[] {
  const by = (i: number) => stops[i];
  const sub = by(2), inv = by(3), pay = by(4), rec = by(5), acc = by(6);
  if (!sub || !inv || !pay || !rec || !acc) return [];
  return [
    { label: `${sub.owner} · ${sub.time}`, title: sub.title, status: sub.status },
    { label: `${inv.owner} · ${inv.time}`, title: inv.title, status: inv.status },
    { label: `${pay.owner} · ${pay.time}`, title: pay.title, status: `${pay.status} → ${rec.status}`, tone: 'bad' },
    { label: `${acc.owner} · ${acc.time}`, title: acc.title, status: acc.status, tone: 'hot' },
  ];
}

/** Inner-page headers: blank glass plates and copper rings turning in 3D. No text. */
export function VaultOrbit({ className = '' }: { className?: string }) {
  return (
    <div className={`vault-orbit ${className}`} aria-hidden="true">
      <div className="vault-stage">
        <div className="vault-ring" />
        <div className="vault-ring vault-ring-2" />
        <div className="vault-spin">
          <div className="vault-coin" />
        </div>
        <div className="vault-plate vault-plate-0" />
        <div className="vault-plate vault-plate-1" />
        <div className="vault-plate vault-plate-2" />
      </div>
    </div>
  );
}
