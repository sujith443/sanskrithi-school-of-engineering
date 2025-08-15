import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import NavLinkItem from '../ui/NavLinkItem.jsx';
import MobileNav from './MobileNav.jsx';
import { Menu, ChevronDown } from 'lucide-react';
import { NAV } from '../../data/nav.js';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [openIdx, setOpenIdx] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (!navRef.current?.contains(e.target)) setOpenIdx(null);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
      solid 
        ? 'bg-white/98 backdrop-blur-2xl border-b border-gray-200 shadow-lg' 
        : 'bg-white/80 backdrop-blur-sm border-b border-gray-100'
    }`} id='header'>
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Left Side */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group relative">
              <div className="relative">
                {/* Main logo container */}
                <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br from-brand via-brand-light to-accent-primary grid place-items-center shadow-xl border-2 transition-all duration-300 ${
                  solid ? 'border-brand/40' : 'border-brand/30'
                } group-hover:shadow-glow group-hover:scale-105 group-hover:rotate-3`}>
                  <span className="text-white text-2xl font-bold drop-shadow-lg">S</span>
                </div>
                
                {/* Animated pulse indicator */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-primary rounded-full animate-pulse shadow-lg border-2 border-white"></div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand to-accent-primary opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
              </div>
              
              {/* <div className="flex flex-col">
                <span className="font-bold text-white text-xl tracking-tight group-hover:text-brand-light transition-colors duration-300">
                  SSB
                </span>
                <span className="text-xs text-text-dim font-medium tracking-[0.2em] uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                  Puttaparthi
                </span>
              </div>
               */}
              {/* Subtle background glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-brand/5 to-accent-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </Link>
          </div>

          {/* Navigation - Center */}
          <nav className="hidden lg:flex items-center absolute left-1/2 transform -translate-x-1/2" ref={navRef}>
            {NAV.map((item, idx) => (
              <div key={idx} className="relative mx-1" onMouseLeave={() => setOpenIdx(null)}>
                {item.children ? (
                  <>
                    <button
                      className={`nav-link flex items-center gap-2 px-4 py-3 font-medium rounded-xl transition-all duration-300 ${
                        openIdx === idx 
                          ? 'text-text bg-blue-50 border border-blue-200 shadow-lg' 
                          : 'text-text-soft hover:text-text hover:bg-blue-50'
                      }`}
                      aria-haspopup={true}
                      aria-expanded={openIdx === idx}
                      onMouseEnter={() => setOpenIdx(idx)}
                      onFocus={() => setOpenIdx(idx)}
                      onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`h-4 w-4 transition-all duration-300 ${
                        openIdx === idx ? 'rotate-180 text-brand' : ''
                      }`} />
                    </button>
                  
                    {/* Enhanced Dropdown */}
                    {openIdx === idx && (
                      <div
                        className="absolute left-1/2 transform -translate-x-1/2 mt-3 w-[600px] backdrop-blur-2xl border border-gray-200 rounded-2xl shadow-xl animate-in fade-in slide-in-from-top-2 duration-200 z-50"
                        role="menu"
                        style={{
                          background: 'rgba(255, 255, 255, 0.95)',
                          backdropFilter: 'blur(16px)',
                          boxShadow: '0 20px 40px -12px rgba(15, 23, 42, 0.15), 0 0 0 1px rgba(15, 23, 42, 0.08)'
                        }}
                        id='submenu'
                      >
                        {/* Header */}
                        <div className="px-6 pt-6 pb-4 border-b border-gray-200" >
                          <h3 className="text-text font-semibold text-xl mb-2">{item.label}</h3>
                          <p className="text-text-soft text-sm">{item.description || 'Explore our offerings'}</p>
                        </div>
                        
                        {/* Grid of links with proper spacing */}
                        <div className="grid grid-cols-2 gap-1 p-4">
                          {item.children.map((childItem, i) => (
                            <Link
                              key={i}
                              to={childItem.href}
                              className="group block p-4 m-1 rounded-xl hover:bg-blue-50 transition-all duration-300 text-text-soft hover:text-text border border-transparent hover:border-blue-200 hover:shadow-md"
                              target={childItem.external ? '_blank' : undefined}
                              rel={childItem.external ? 'noopener noreferrer' : undefined}
                            >
                              <div className="flex items-start gap-4">
                                <div className="w-3 h-3 bg-accent-primary rounded-full opacity-70 group-hover:opacity-100 transition-all duration-300 mt-1.5 flex-shrink-0 group-hover:scale-110"></div>
                                <div className="flex-1 min-w-0" id='child'>
                                  <div className="font-semibold text-text group-hover:text-brand transition-colors duration-300 mb-2 leading-tight">
                                    {childItem.label}
                                  </div>
                                  {childItem.description && (
                                    <div className="text-xs text-text-dim group-hover:text-text-soft leading-relaxed">
                                      {childItem.description}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href}
                    className="nav-link px-4 py-5 font-medium rounded-xl text-text-soft hover:text-text hover:bg-blue-50 transition-all duration-300"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          
        </div>
      </div>
      
      {/* Enhanced bottom border gradient */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent transition-opacity duration-500 ${
        solid ? 'opacity-100' : 'opacity-0'
      }`}></div>
    </header>
  );
}