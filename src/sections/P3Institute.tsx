import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GraduationCap,
  FlaskConical,
  Layers,
  Users,
  BookOpen,
  Microscope,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: FlaskConical,
    title: '产学研深度融合',
    desc: '打造产学研深度融合的应急安全创新平台，为高水平大学建设及应急安全产业发展提供人才支撑和技术保障。',
  },
  {
    icon: GraduationCap,
    title: '顶尖科学家智库',
    desc: '依托李德仁院士领衔的顶尖科学家智库，直接参与国家级前沿项目与重大应急攻关课题。',
  },
  {
    icon: Layers,
    title: '双轨制发展平台',
    desc: '独一无二的企业-研究院双聘机会：既享受高科技企业的高效运作与市场化薪酬，又深度融入顶尖高校的科研环境与学术资源。',
  },
];

const stats = [
  { num: 10, suffix: '+', label: '创新实验室', icon: Microscope },
  { num: 3, suffix: '', label: '科研支撑中心', icon: BookOpen },
  { num: 15, suffix: '+', label: '院士与领衔专家', icon: Users },
  { num: 100, suffix: '%', label: '产学研融合', icon: Layers },
];

function AnimatedCounter({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const duration = 1500;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, inView]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function P3Institute() {
  const sectionRef = useRef<HTMLElement>(null);
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.inst-header-item',
        { y: -30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.inst-header',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.inst-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.inst-cards',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      ScrollTrigger.create({
        trigger: '.inst-stats',
        start: 'top 85%',
        onEnter: () => setStatsInView(true),
      });

      gsap.fromTo(
        '.inst-stat',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.inst-stats',
            start: 'top 85%',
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
      id="page-3"
      className="section-full flex flex-col items-center justify-center relative bg-[#050505]"
    >
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-gradient-to-bl from-[#E4FF1A]/[0.02] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-gradient-to-tr from-[#4A9EFF]/[0.015] to-transparent pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.012] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(228,255,26,0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 max-w-7xl">
        {/* Header */}
        <div className="inst-header text-center mb-16">
          <div className="inst-header-item mb-5 flex items-center justify-center gap-3">
            <div className="h-[2px] w-8 bg-[#E4FF1A]" />
            <span className="font-mono-tag text-[#E4FF1A] tracking-widest">
              研究院介绍
            </span>
            <div className="h-[2px] w-8 bg-[#E4FF1A]" />
          </div>

          <h2 className="inst-header-item text-4xl md:text-5xl lg:text-7xl font-display text-white leading-tight mb-5">
            广州大学
            <br />
            <span className="text-gradient">应急安全创新研究院</span>
          </h2>

          <p className="inst-header-item text-[#888] text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-3">
            广州大学人工智能学院下设二级科研机构，依托广州大学人工智能学科优势，
            联合校企合作单位广东铭昕科技有限公司，聚焦应急安全领域科研创新、技术转化及产业服务。
          </p>

          <div className="inst-header-item inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E4FF1A]/20 bg-[#E4FF1A]/[0.04] mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E4FF1A]" />
            <span className="font-mono-tag text-[#E4FF1A] text-[11px]">
              2025 软科世界一流学科排名前百强
            </span>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="inst-cards grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, i) => (
            <div
              key={i}
              className="inst-card card-dark p-8 group relative overflow-hidden"
            >
              {/* Numbered index */}
              <div className="absolute top-6 right-6 font-mono-tag text-[#E4FF1A]/10 text-4xl font-bold">
                {String(i + 1).padStart(2, '0')}
              </div>

              <div className="w-14 h-14 rounded-2xl bg-[#E4FF1A]/[0.06] flex items-center justify-center mb-6 group-hover:bg-[#E4FF1A]/[0.12] transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-[#E4FF1A]" />
              </div>

              <h3 className="text-xl md:text-2xl font-heading text-white mb-4 tracking-tight group-hover:text-[#E4FF1A] transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-[#888] text-sm leading-relaxed">
                {feature.desc}
              </p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#E4FF1A] to-transparent group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="inst-stats grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="inst-stat text-center p-6 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:border-[#E4FF1A]/20 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E4FF1A]/[0.06] flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-5 h-5 text-[#E4FF1A]/60" />
              </div>
              <div className="text-3xl md:text-4xl font-display text-[#E4FF1A] mb-2">
                <AnimatedCounter
                  target={stat.num}
                  suffix={stat.suffix}
                  inView={statsInView}
                />
              </div>
              <div className="font-mono-tag text-[#666] text-xs tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
