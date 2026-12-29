'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Phone, ChevronDown, Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useAppContext } from './Providers';
import { PHONE_TEL, PHONE_DISPLAY, PHONE_WHATSAPP } from '@/lib/constants';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { openInquiry } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destinationsOpen, setDestinationsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Tour Packages', path: '/tours' },
    { label: 'Offers', path: '/offers' },
    { label: 'Cabs', path: '/cabs' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ];

  const destinationItems = [
    { label: 'Rajasthan Heritage', path: '/destinations/rajasthan', desc: 'Jaipur, Jodhpur, Udaipur, Jaisalmer' },
    { label: 'Himachal Hills', path: '/destinations/himachal', desc: 'Shimla, Manali, Solang, Kasol' },
    { label: 'Uttarakhand Devbhoomi', path: '/destinations/uttarakhand', desc: 'Rishikesh, Haridwar, Mussoorie' },
  ];

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setDestinationsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE6F2] font-montserrat">
      {/* Top Banner Bar */}
      <div className="bg-[#0F2A52] text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-[#FDBA74] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#CC4A0A] animate-pulse mr-2"></span>
              24/7 Live Desk:
            </span>
            <a
              href={`tel:${PHONE_TEL}`}
              className="hover:text-[#FDBA74] font-medium flex items-center transition-colors"
            >
              <Phone className="w-3 h-3 mr-1" /> {PHONE_DISPLAY}
            </a>
          </div>

          <div className="flex items-center space-x-3 ml-auto">
            <a
              href={`https://wa.me/${PHONE_WHATSAPP}?text=Hello%20Satnam%20Voyages%2C%20I%20would%20like%20to%20inquire%20about%20a%20tour%20package%20or%20cab%20service.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-2.5 py-1 rounded bg-[#128C4A] hover:bg-[#0E7440] text-white font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 mr-1" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 cursor-pointer group shrink-0" onClick={closeMenus}>
            <Image src="/assets/header_logo.png" alt="Satnam Voyages" width={200} height={64} className="h-14 xl:h-16 w-auto" priority />
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`px-2.5 xl:px-3 py-2 rounded-lg text-sm xl:text-[15px] font-semibold whitespace-nowrap transition-colors ${
 isActive
 ? 'text-[#1F4BA5] bg-[#EAF2FB] font-bold'
 : 'text-[#0F2A52] hover:text-[#1F4BA5] hover:bg-[#EAF2FB]'
 }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Destinations Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDestinationsOpen(!destinationsOpen)}
                className={`px-2.5 xl:px-3 py-2 rounded-lg text-sm xl:text-[15px] font-semibold whitespace-nowrap flex items-center transition-colors ${
 pathname?.startsWith('/destinations')
 ? 'text-[#1F4BA5] bg-[#EAF2FB] font-bold'
 : 'text-[#0F2A52] hover:text-[#1F4BA5] hover:bg-[#EAF2FB]'
 }`}
              >
                Destinations
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${destinationsOpen ? 'rotate-180' : ''}`} />
              </button>

              {destinationsOpen && (
                <div
                  onMouseLeave={() => setDestinationsOpen(false)}
                  className="absolute left-0 mt-2 w-72 bg-white rounded-xl border border-[#DCE6F2] py-2 z-50"
                >
                  {destinationItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={closeMenus}
                      className="w-full text-left px-4 py-2.5 hover:bg-[#EAF2FB] transition-colors block group"
                    >
                      <span className="font-semibold text-[#0F2A52] group-hover:text-[#0F2A52] text-sm block">
                        {item.label}
                      </span>
                      <span className="text-xs text-stone-600 block">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-3 shrink-0">
            <button
              onClick={() => openInquiry()}
              id="header-plan-trip-cta"
              className="px-6 h-11 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold text-sm whitespace-nowrap transition-colors flex items-center"
            >
              Get a free quote
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:text-[#0F2A52] hover:bg-[#D6E5F6]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#DCE6F2] px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={closeMenus}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
 pathname === link.path ? 'bg-[#EAF2FB] text-[#1F4BA5]' : 'text-stone-800'
 }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2 pb-1 px-3 text-xs font-bold text-stone-600">
              Destinations
            </div>
            {destinationItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={closeMenus}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium ${
 pathname === item.path ? 'bg-[#EAF2FB] text-[#1F4BA5]' : 'text-stone-700'
 }`}
              >
                📍 {item.label}
              </Link>
            ))}

            <Link
              href="/about"
              onClick={closeMenus}
              className={`text-left px-3 py-2.5 mt-1 rounded-lg text-sm font-semibold ${
 pathname === '/about' ? 'bg-[#EAF2FB] text-[#1F4BA5]' : 'text-stone-800'
 }`}
            >
              About Us
            </Link>
          </div>

          <div className="pt-3 border-t border-[#DCE6F2] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openInquiry();
              }}
              className="w-full py-3 rounded-full bg-[#CC4A0A] hover:bg-[#A93C06] text-white font-bold text-center text-sm"
            >
              Get a free quote
            </button>
            <a
              href={`tel:${PHONE_TEL}`}
              className="w-full py-2.5 rounded-xl border border-[#DCE6F2] bg-white text-stone-800 font-semibold text-center text-sm flex items-center justify-center"
            >
              <Phone className="w-4 h-4 mr-2 text-stone-600" /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
