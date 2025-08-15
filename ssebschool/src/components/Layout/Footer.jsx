import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container py-10 grid gap-8 md:grid-cols-4 text-text-soft">
        <div>
          <div className="text-white font-semibold">SSB</div>
          <p className="mt-2">Sanskrithi School of Business — a modern business school focused on real-world impact.</p>
        </div>
        <div>
          <div className="text-white font-medium">Explore</div>
          <ul className="mt-2 space-y-2">
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/programs" className="hover:text-white">Programs</Link></li>
            <li><Link to="/placements/recruiters" className="hover:text-white">Recruiters</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-medium">Resources</div>
          <ul className="mt-2 space-y-2">
            <li><Link to="/mandatory-disclosure" className="hover:text-white">Mandatory Disclosure</Link></li>
            <li><Link to="/ugc-self-disclosure" className="hover:text-white">UGC Self-disclosure</Link></li>
            <li><Link to="/naac" className="hover:text-white">NAAC</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-medium">Contact</div>
          <p className="mt-2">Anantapur, Andhra Pradesh, India</p>
          <p>info@sanskrithisb.ac.in</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container py-4 text-sm text-text-dim flex items-center justify-between">
          <span>© {new Date().getFullYear()} SSB</span>
          <span>Built with ♥ React + Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
