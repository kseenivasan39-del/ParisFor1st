import React, { useState } from 'react';
import { Menu, X, Check } from 'lucide-react';
import { NavItem } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenContact: () => void;
  onOpenMobileMenu: () => void;
  isMobileMenuOpen: boolean;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Projects', href: '#projects' },
  { label: 'About us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const languages = [
  { code: 'en', name: 'English (UK)', label: 'EN', flagUrl: 'https://flagcdn.com/w40/gb.png' },
  { code: 'nl', name: 'Nederlands', label: 'NL', flagUrl: 'https://flagcdn.com/w40/nl.png' },
  { code: 'de', name: 'Deutsch', label: 'DE', flagUrl: 'https://flagcdn.com/w40/de.png' },
  { code: 'fr', name: 'Français', label: 'FR', flagUrl: 'https://flagcdn.com/w40/fr.png' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenContact,
  onOpenMobileMenu,
  isMobileMenuOpen,
}) => {
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  return (
    <header id="banner-header" className="relative z-30 w-full pt-5 sm:pt-7 px-6 sm:px-10 lg:px-14">
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        
        {/* Left: SUNROCK Brand Logo */}
        <div className="flex items-center z-10">
          <a
            id="brand-logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('Home');
            }}
            className="text-xl sm:text-2xl font-bold tracking-wider text-white no-underline hover:opacity-90 transition-opacity uppercase select-none"
          >
            SUNROCK
          </a>
        </div>

        {/* Center: Perfectly Centered Sleek Floating Navigation Pill Bar */}
        <nav
          id="desktop-nav-menu"
          aria-label="Main Navigation"
          className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 bg-white/[0.07] border border-white/10 px-2 py-1.5 rounded-full backdrop-blur-2xl shadow-xl z-10 whitespace-nowrap flex-nowrap"
        >
          <ul className="flex items-center gap-1 sm:gap-1.5 lg:gap-2.5 list-none m-0 p-0 whitespace-nowrap flex-nowrap">
            {navItems.map((item) => {
              const isActive = activeTab === item.label;
              return (
                <li key={item.label} className="shrink-0 whitespace-nowrap">
                  <button
                    id={`nav-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      setActiveTab(item.label);
                      if (item.label === 'Contact') {
                        onOpenContact();
                      }
                    }}
                    className={`cursor-pointer whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? 'bg-white text-black px-4 sm:px-5 lg:px-6 py-1.5 sm:py-2 rounded-full font-bold text-sm shadow-md'
                        : 'text-sm font-medium text-white/70 hover:text-white px-2.5 sm:px-3 py-1.5'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Open menu (No flag, transparent blur pill) */}
        <div className="flex items-center gap-3 z-10">
          {/* Language selector toggle in pill */}
          <div className="relative hidden sm:block">
            <button
              id="language-selector-btn"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-2 bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 px-5 py-2 rounded-full cursor-pointer transition-all text-sm font-medium text-white backdrop-blur-2xl"
              aria-expanded={langDropdownOpen}
              title="Open menu"
            >
              <span className="text-sm font-medium text-white/90">
                Open menu
              </span>
            </button>

            {/* Language Selection Dropdown Menu */}
            {langDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setLangDropdownOpen(false)}
                />
                <div
                  id="language-dropdown-menu"
                  className="absolute right-0 mt-3 w-48 bg-zinc-950/95 border border-white/15 rounded-2xl p-2 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
                >
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                    Select Region
                  </div>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      id={`lang-option-${lang.code}`}
                      onClick={() => {
                        setSelectedLang(lang);
                        setLangDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-white hover:bg-white/10 transition-colors text-left cursor-pointer"
                    >
                      <span className="font-medium">{lang.name}</span>
                      {selectedLang.code === lang.code && (
                        <Check className="w-3.5 h-3.5 text-blue-500" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Mobile menu trigger */}
          <button
            id="open-menu-btn"
            onClick={onOpenMobileMenu}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.07] border border-white/15 text-white hover:bg-white/[0.12] backdrop-blur-2xl transition-all cursor-pointer"
            aria-label="Open navigation menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
};
