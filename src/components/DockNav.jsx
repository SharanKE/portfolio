import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE, STATIONS } from '../data/portfolioData';

export default function DockNav({ activeStation, onJump }) {
  return (
    <div className="dock-wrap">
      <header className="dock">
        <a
          href="#hero"
          className="dock-brand"
          onClick={(e) => {
            e.preventDefault();
            onJump('hero');
          }}
        >
          <span className="dock-dot" />
          {PROFILE.brand}
        </a>

        <nav className="dock-nav" aria-label="3D Station Navigation">
          {STATIONS.map((st) => (
            <button
              key={st.id}
              type="button"
              className={`dock-pill ${activeStation === st.id ? 'active' : ''}`}
              onClick={() => onJump(st.id)}
            >
              {st.shortLabel}
            </button>
          ))}
        </nav>

        <div className="dock-actions">
          <a
            className="dock-btn"
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>
          <a
            className="dock-btn"
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </header>
    </div>
  );
}
