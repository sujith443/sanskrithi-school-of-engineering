import React from 'react';
import faculty from '../data/faculty.js';
import SectionHeader from '../components/ui/SectionHeader.jsx';

export default function Faculty() {
  return (
    <div className="container py-12">
      <SectionHeader eyebrow="Faculty" title="Learn from practitioners" />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {faculty.map((f, i) => (
          <div key={i} className="card">
            <img src={f.photo} alt={f.name} className="h-44 w-full object-cover rounded-xl2" loading="lazy" />
            <div className="mt-3">
              <div className="text-white font-medium">{f.name}</div>
              <div className="text-text-dim text-sm">{f.title}</div>
              <p className="text-text-soft mt-2 text-sm">{f.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}