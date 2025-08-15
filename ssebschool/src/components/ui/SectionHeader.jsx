import React from 'react';

export default function SectionHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <div className={`mb-8 ${center ? 'text-center' : ''}`}>
      {eyebrow && <div className="text-brand tracking-widest uppercase text-xs mb-2">{eyebrow}</div>}
      <h2 className="text-2xl md:text-3xl font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-text-soft mt-2 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}