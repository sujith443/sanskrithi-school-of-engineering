import React from 'react';
import SectionHeader from '../components/ui/SectionHeader.jsx';

export default function Committees() {
  const committees = [
    { name: 'Grievance Redressal Committee', link: '/grievance-redressal' },
    { name: 'Internal Complaints Committee (ICC)', link: '/grievance-redressal' },
    { name: 'Anti-Ragging Cell', link: '/grievance-redressal' },
    { name: 'NSS Cell', link: '/grievance-redressal' },
  ];
  return (
    <div className="container py-12">
      <SectionHeader eyebrow="Committees" title="Institutes & Cells" />
      <div className="grid md:grid-cols-2 gap-6">
        {committees.map((c, i) => (
          <a key={i} href={c.link} className="card hover:bg-white/10">
            <h3 className="text-white font-medium">{c.name}</h3>
            <p className="text-text-dim text-sm mt-1">Click to view details and documents</p>
          </a>
        ))}
      </div>
    </div>
  );
}