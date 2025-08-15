import React from 'react';
import SectionHeader from '../components/ui/SectionHeader.jsx';

export default function Facilities() {
  const items = [
    { t: 'Modern Library', d: 'Digital subscriptions, research databases, and reading lounges.', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600' },
    { t: 'IT Infrastructure', d: 'High-availability labs and Wi‑Fi campus.', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600' },
    { t: 'Sports & Fitness', d: 'Grounds and gym for holistic development.', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600' },
    { t: 'Residential', d: 'Safe on-campus housing with amenities.', img: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600' },
  ];
  return (
    <div className="container py-12">
      <div className="mb-12">
        <div className="aspect-[16/6] rounded-2xl overflow-hidden glass mb-8">
          <img src="https://images.unsplash.com/photo-1607013251379-e6ebd96b8da0?w=1600" alt="Modern campus facilities" className="w-full h-full object-cover" loading="lazy" />
        </div>
      </div>
      
      <SectionHeader eyebrow="Facilities" title="A campus designed to learn and live" />
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((it, i) => (
          <div key={i} className="card">
            <div className="mb-4">
              <img src={it.img} alt={it.t} className="w-full h-32 object-cover rounded-xl" loading="lazy" />
            </div>
            <h3 className="text-white font-medium text-lg">{it.t}</h3>
            <p className="text-text-soft mt-1">{it.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}