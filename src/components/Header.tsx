import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BRAND_NAME, NAV_LINKS} from '../data/content';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#ECDDED]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-lg sm:text-xl font-bold tracking-tight text-[#2D1039] whitespace-nowrap shrink-0"
        >
          {BRAND_NAME}
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="मुख्य नेव्हिगेशन"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#5A4366]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#BE185D] transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-8 hover:underline decoration-[#F472B6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#6B21A8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#581C87] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            माहिती मिळवा
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#2D1039] hover:bg-[#F9F3FC] transition-colors cursor-pointer"
            aria-label={menuOpen ? 'मेनू बंद करा' : 'मेनू उघडा'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#ECDDED] bg-white px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="मोबाईल मेनू">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#2D1039] hover:bg-[#FDF2F8] hover:text-[#BE185D] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#6B21A8] px-5 py-3 text-sm font-medium text-white hover:bg-[#581C87] transition-colors min-h-[44px]"
            >
              माहिती मिळवा
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
