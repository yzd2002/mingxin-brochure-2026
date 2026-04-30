import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, Eye, Cpu, Radar, Building2, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    icon: Building2,
    label: '国家级高新技术企业',
    color: '#E4FF1A',
  },
  {
    icon: Award,
    label: '广州大学研究院孵化',
    color: '#4A9EFF',
  },
];

const cards = [
  {
    icon: Rocket,
    title: '使命愿景',
    headline: '智能驱动进化，科技守护生命',
    desc: '致力于成为应急产业空天地一体化智能监测与具身智能机器人领域的创新引擎，让人工智能技术切实守护人民生命财产安全。',
  },
  {
    icon: Eye,
    title: '核心理念',
    headline: '技术赋能产业，智能驱动未来',
    desc: '构建覆盖人工智能、空天地遥感、工业智能化、新材料等多领域技术矩阵，推动AI在应急、工业和医疗等方面的深度应用与规模化实践。',
  },
  {
    icon: Cpu,
    title: '技术方向',
    headline: '空-天-地-水一体化',
    desc: '打造从卫星遥感、无人机巡检、地面传感到水下探测的全域智能感知体系，结合具身智能机器人实现全场景自主响应。',
  },
  {
    icon: Radar,
    title: '应用场景',
    headline: '应急 · 工业 · 医疗',
    desc: '森林防火、危化品监测、防汛应急、城市公共安全、工业智能巡检、医疗辅助诊断等关键领域的产品化落地。',
  },
];

const techTags = [
  '人工智能',
  '空天地遥感',
  '工业智能化',
  '新材料',
  '应急监测',
  '具身机器人',
  '数字孪生',
  '多模态大模型',
  '知识图谱',
];

export default function P2Company() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.company-bg-text', {
        x: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.fromTo(
        '.company-header-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.company-header',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.company-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.company-cards-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.tag-pill-anim',
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.tags-row',
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="page-2"
      className="section-full flex items-center relative overflow-hidden bg-[#050505]"
    >
      {/* Giant Background Text */}
      <div className="company-bg-text absolute left-0 top-1/2 -translate-y-1/2 text-[20vw] font-display text-white/[0.02] leading-none pointer-events-none select-none whitespace-nowrap">
        MINGXIN TECH
      </div>

      {/* Gradient Accent */}
      <div className="absolute left-0 top-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-[40%] h-[60%] bg-gradient-to-br from-[#E4FF1A]/[0.02] to-transparent" />
        <div className="absolute bottom-0 right-0 w-[30%] h-[40%] bg-gradient-to-tl from-[#4A9EFF]/[0.015] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Header */}
        <div className="company-header mb-14">
          <div className="company-header-item mb-5 flex items-center gap-3">
            <div className="w-8 h-[2px] bg-[#E4FF1A]" />
            <span className="font-mono-tag text-[#E4FF1A] tracking-widest uppercase">
              公司介绍
            </span>
          </div>

          <h2 className="company-header-item text-4xl md:text-5xl lg:text-7xl font-display text-white leading-[1.05] mb-5">
            广东铭昕科技
            <br />
            <span className="text-gradient-accent">有限公司</span>
          </h2>

          <p className="company-header-item text-base md:text-lg text-[#888] max-w-2xl leading-relaxed mb-6">
            广东铭昕科技有限公司是由广州大学研究院孵化的国家级高新技术企业，专注于人工智能技术在应急领域的产业化应用，以"技术赋能产业，智能驱动未来"为核心理念。
          </p>

          {/* Highlight Badges */}
          <div className="company-header-item flex flex-wrap gap-3">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg border border-white/[0.06] bg-white/[0.02]"
              >
                <h.icon className="w-4 h-4" style={{ color: h.color }} />
                <span className="text-sm text-[#b0b0b0]">{h.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="company-cards-grid grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {cards.map((card, i) => (
            <div
              key={i}
              className="company-card card-dark p-7 md:p-8 group relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#E4FF1A] to-[#4AFF9E] group-hover:w-full transition-all duration-700" />

              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#E4FF1A]/[0.06] flex items-center justify-center group-hover:bg-[#E4FF1A]/[0.12] transition-colors duration-300">
                  <card.icon className="w-5 h-5 text-[#E4FF1A]" />
                </div>
                <span className="font-mono-tag text-[#E4FF1A]/80 tracking-widest">
                  {card.title}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-heading text-white mb-3 group-hover:text-[#E4FF1A] transition-colors duration-300">
                {card.headline}
              </h3>

              <p className="text-sm text-[#888] leading-relaxed">
                {card.desc}
              </p>

              {/* Hover glow */}
              <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-[#E4FF1A]/[0.04] rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Tech Tags */}
        <div className="tags-row flex flex-wrap gap-2 justify-center">
          {techTags.map((tag) => (
            <span key={tag} className="tag-pill-anim tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
