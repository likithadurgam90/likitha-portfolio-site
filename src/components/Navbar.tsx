import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#FAF8F4]/95 text-[#1C1816] backdrop-blur-md border-b border-[#1C1816]/10'
          : 'bg-transparent text-[#FAF8F4] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:h-20 lg:px-10">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-medium tracking-tight whitespace-nowrap shrink-0 md:text-xl"
        >
          {PROFILE.fullName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors duration-150 ${
                scrolled
                  ? 'text-[#5C534C] hover:text-[#1C1816] hover:border-[#1C1816]'
                  : 'text-[#FAF8F4]/85 hover:text-[#FAF8F4] hover:border-[#FAF8F4]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className={`hidden md:inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              scrolled
                ? 'bg-[#1C1816] text-[#FAF8F4] hover:bg-[#BA5525]'
                : 'bg-[#FAF8F4] text-[#1C1816] hover:bg-[#F2EDE5]'
            }`}
          >
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#1C1816]/10 bg-[#FAF8F4] px-6 py-5 text-[#1C1816] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#1C1816] hover:text-[#BA5525]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1C1816] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#BA5525] cursor-pointer"
            >
              View Resume
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
