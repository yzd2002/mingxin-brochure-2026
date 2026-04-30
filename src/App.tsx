import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import P1Hero from './sections/P1Hero';
import P2Company from './sections/P2Company';
import P3Institute from './sections/P3Institute';
import P4Positions from './sections/P4Positions';
import P5Join from './sections/P5Join';

gsap.registerPlugin(ScrollTrigger);

const pages = [
  { id: 'page-1', label: '封面' },
  { id: 'page-2', label: '公司' },
  { id: 'page-3', label: '研究院' },
  { id: 'page-4', label: '岗位' },
  { id: 'page-5', label: '加入' },
];

export default function App() {
  const [activePage, setActivePage] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navVisible, setNavVisible] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const lenisRef = useRef<Lenis | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];
    pages.forEach((page, index) => {
      const el = document.getElementById(page.id);
      if (el) {
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActivePage(index),
          onEnterBack: () => setActivePage(index),
        });
        triggers.push(st);
      }
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
      setNavVisible(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('pos-card') ||
        target.classList.contains('company-card') ||
        target.classList.contains('inst-card') ||
        target.classList.contains('card-dark')
      ) {
        setCursorVariant('hover');
      } else {
        setCursorVariant('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  useEffect(() => {
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        x: cursorPos.x,
        y: cursorPos.y,
        duration: 0.08,
        ease: 'power2.out',
      });
    }
  }, [cursorPos]);

  const scrollToPage = useCallback((index: number) => {
    const el = document.getElementById(pages[index].id);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    }
  }, []);

  const getCursorClasses = () => {
    const base =
      'fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference transition-all duration-150';
    if (cursorVariant === 'hover') {
      return `${base} w-12 h-12 -ml-6 -mt-6 rounded-full border-2 border-[#E4FF1A] bg-transparent`;
    }
    return `${base} w-2 h-2 -ml-1 -mt-1 rounded-full bg-white`;
  };

  const isTouch =
    typeof window !== 'undefined' && 'ontouchstart' in window;

  return (
    <div className="relative bg-[#050505]">
      {/* Custom Cursor */}
      {!isTouch && (
        <div ref={cursorRef} className={getCursorClasses()} />
      )}

      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Top Navigation */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          navVisible
            ? 'glass-strong shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E4FF1A] flex items-center justify-center">
              <span className="text-[#050505] font-display text-xs">MX</span>
            </div>
            <span className="font-heading text-white text-sm hidden sm:block">
              铭昕科技
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {pages.map((page, index) => (
              <button
                key={page.id}
                onClick={() => scrollToPage(index)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-tag tracking-wider transition-all duration-300 ${
                  activePage === index
                    ? 'text-[#E4FF1A] bg-[#E4FF1A]/[0.06]'
                    : 'text-[#666] hover:text-white'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <a
            href="mailto:2401111090@gsm.pku.edu.cn?subject=应聘岗位-姓名-最高学历-毕业院校"
            className="px-4 py-2 bg-[#E4FF1A] text-[#050505] text-xs font-semibold rounded-lg hover:bg-[#d4ef1a] transition-colors"
          >
            投递简历
          </a>
        </div>
      </nav>

      {/* Side Navigation Indicators */}
      <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3">
        {pages.map((page, index) => (
          <button
            key={index}
            onClick={() => scrollToPage(index)}
            className="group relative flex items-center"
            aria-label={`Go to ${page.label}`}
          >
            {/* Label on hover */}
            <span className="absolute right-full mr-3 font-mono-tag text-[10px] text-[#666] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {page.label}
            </span>
            <div
              className={`nav-indicator ${activePage === index ? 'active' : ''}`}
            />
          </button>
        ))}
      </div>

      {/* Page Counter */}
      <div className="fixed left-6 md:left-8 bottom-8 z-50 flex items-end gap-2">
        <span className="font-mono-tag text-[#E4FF1A] text-xl font-bold">
          {String(activePage + 1).padStart(2, '0')}
        </span>
        <div className="w-6 h-px bg-[#333] mb-2" />
        <span className="font-mono-tag text-[#444] text-xs mb-0.5">
          {String(pages.length).padStart(2, '0')}
        </span>
      </div>

      {/* Main Content */}
      <main className="relative">
        <P1Hero />
        <P2Company />
        <P3Institute />
        <P4Positions />
        <P5Join />
      </main>
    </div>
  );
}
