import React from 'react';
import './Loader.css';

export default function Loader({ label = 'Loading' }) {
  return (
    <div className="lg-loader" role="status" aria-live="polite" aria-label={label}>
      <div className="lg-loader__ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle className="lg-loader__track" cx="60" cy="60" r="52" />
          <circle className="lg-loader__arc" cx="60" cy="60" r="52" />
        </svg>
        <span className="lg-loader__mono">LG</span>
      </div>
      <p className="lg-loader__name">Luxe Gatherings</p>
      <span className="lg-loader__line" />
    </div>
  );
}
