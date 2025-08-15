import React from 'react';
import LogoCloud from '../../components/ui/LogoCloud.jsx';
import logos from '../../data/recruiters.js';

export default function Recruiters() {
  return (
    <div className="container py-12">
      <h1 className="text-white text-2xl font-semibold">Our Recruiters</h1>
      <p className="text-text-soft mt-2">A snapshot of companies that have engaged with SSB.</p>
      <div className="mt-6">
        <LogoCloud logos={logos} />
      </div>
    </div>
  );
}