'use client';

import React from 'react';

export function ScrollDownButton({ targetId = 'main-content' }: { targetId?: string }) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      id="scroll-down"
      className="button-wrap left"
      aria-label="Scroll to Explore"
      onClick={handleClick}
      style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer' }}
    >
      <div className="icon-wrap parallax-wrap get-this-color 1x">
        <div className="button-icon parallax-element">
          <i className="fa-solid fa-arrow-down" aria-hidden="true" />
        </div>
      </div>
      <div className="button-text sticky">
        <span data-hover="Scroll to Explore">Scroll to Explore</span>
      </div>
    </button>
  );
}
