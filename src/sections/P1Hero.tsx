import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleCanvas from '../components/ParticleCanvas';

export default function P1Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });

      tl.fromTo(
        '.hero-label',
        { width: 0, opacity: 0 },
        { width: 'auto', opacity: 1, duration: 0.8, ease: 'power3.out' }
      );

      tl.fromTo(
        titleRef.current?.querySelectorAll('.word') || [],
        { y: 100, opacity: 0, rotateX: -40 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power4.out',
        },
        '-=0.4'
      );

      tl.fromTo(
        subRef.current?.querySelectorAll('.sub-item') || [],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
        '-=0.6'
      );

      tl.fromTo(
        badgesRef.current?.querySelectorAll('.badge-item') || [],
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'back.out(1.7)',
        },
        '-=0.4'
      );

      tl.fromTo(
        scrollRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.2'
      );

      gsap.to('.hero-orb-1', {
        x: 30,
        y: -20,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to('.hero-orb-2', {
        x: -20,
        y: 30,
        duration: 10,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="page-1"
      className="section-full flex items-center justify-center relative grain-overlay"
    >
      {/* Gradient Orbs */}
      <div className="hero-orb-1 absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full bg-[#E4FF1A]/[0.03] blur-[120px] pointer-events-none" />
      <div className="hero-orb-2 absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#4A9EFF]/[0.03] blur-[100px] pointer-events-none" />

      {/* Particle Network */}
      <ParticleCanvas className="z-0 opacity-60" />

      {/* Scan Line Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        <div
          className="w-full h-px bg-gradient-to-r from-transparent via-[#E4FF1A]/20 to-transparent"
          style={{ animation: 'scan-line 8s linear infinite' }}
        />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(228,255,26,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(228,255,26,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 max-w-7xl mx-auto text-center">
        {/* Top Label */}
        <div className="hero-label mb-10 inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#E4FF1A]/20 bg-[#E4FF1A]/[0.04]">
          <span className="w-2 h-2 rounded-full bg-[#E4FF1A] animate-pulse" />
          <span className="font-mono-tag text-[#E4FF1A] tracking-widest">
            GUANGDONG MINGXIN TECHNOLOGY
          </span>
        </div>

        {/* Main Title */}
        <div ref={titleRef} className="mb-8" style={{ perspective: '800px' }}>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] tracking-tight">
            <span className="word inline-block text-gradient">空天地</span>
            <br />
            <span className="word inline-block text-white">智能感知</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div ref={subRef} className="max-w-2xl mx-auto mb-10">
          <p className="sub-item text-xl md:text-2xl lg:text-3xl text-[#b0b0b0] font-light leading-relaxed mb-5">
            与具身智能系统专家
          </p>
          <p className="sub-item text-sm md:text-base text-[#666] leading-relaxed max-w-lg mx-auto">
            国家级高新技术企业，由广州大学研究院孵化
            <br />
            聚焦应急产业空天地一体化智能监测与具身智能机器人
          </p>
        </div>

        {/* Badges */}
        <div ref={badgesRef} className="flex flex-wrap justify-center gap-3">
          {['人工智能', '空天地遥感', '具身智能', '应急安全', '数字孪生'].map(
            (tag) => (
              <span
                key={tag}
                className="badge-item px-4 py-2 rounded-full text-xs font-mono-tag text-[#E4FF1A]/70 border border-[#E4FF1A]/10 bg-[#E4FF1A]/[0.03] hover:border-[#E4FF1A]/30 hover:text-[#E4FF1A] transition-all duration-300"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono-tag text-[#666] text-[10px] tracking-[0.3em]">
          SCROLL
        </span>
        <div className="w-5 h-8 rounded-full border border-[#333] flex justify-center pt-1.5">
          <div className="w-0.5 h-2 bg-[#E4FF1A] rounded-full animate-bounce" />
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-[#222] pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-[#222] pointer-events-none" />
    </section>
  );
}
