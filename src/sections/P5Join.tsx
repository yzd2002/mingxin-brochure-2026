import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Target,
  Trophy,
  TrendingUp,
  Heart,
  Sparkles,
  MapPin,
  Mail,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: Target,
    title: '双轨制发展',
    desc: '企业-研究院双聘，学术与产业双重成长路径',
  },
  {
    icon: Trophy,
    title: '顶级科研资源',
    desc: '李德仁院士团队并肩，参与国家级重大项目',
  },
  {
    icon: TrendingUp,
    title: '竞争力薪酬',
    desc: '远高于市场水平的薪资 + 项目奖金 + 股权激励',
  },
  {
    icon: Sparkles,
    title: '清晰成长路径',
    desc: '技术与管理序列并行，专家导师一对一指导',
  },
  {
    icon: Heart,
    title: '全面福利保障',
    desc: '全额五险一金、补充商业医疗、年度体检',
  },
];

export default function P5Join() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const email = '2401111090@gsm.pku.edu.cn';

  const handleCopy = () => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.join-title-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.join-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.benefit-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.benefits-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.join-action',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.join-action',
            start: 'top 90%',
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
      id="page-5"
      className="section-full flex flex-col items-center justify-center relative"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-[#E4FF1A]/[0.015] blur-[150px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#4A9EFF]/[0.015] blur-[120px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.01] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(228,255,26,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(228,255,26,0.3) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 max-w-6xl mx-auto flex flex-col items-center">
        {/* Title */}
        <div className="join-title text-center mb-14">
          <div className="join-title-item mb-5 flex items-center justify-center gap-3">
            <div className="h-[2px] w-8 bg-[#E4FF1A]" />
            <span className="font-mono-tag text-[#E4FF1A] tracking-widest">
              加入我们
            </span>
            <div className="h-[2px] w-8 bg-[#E4FF1A]" />
          </div>

          <h2 className="join-title-item text-4xl md:text-6xl lg:text-8xl font-display text-white leading-[0.95] mb-6">
            共创
            <span className="text-gradient">智能未来</span>
            <br />
            <span className="text-[#E4FF1A]">科技守护生命</span>
          </h2>

          <p className="join-title-item text-[#888] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            你的智慧与代码，将直接应用于国家级应急项目，
            <br className="hidden md:block" />
            推动 AI 在应急、工业、医疗等关键领域的规模化落地。
          </p>
        </div>

        {/* Benefits */}
        <div className="benefits-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14 w-full">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="benefit-card p-5 rounded-2xl border border-white/[0.04] bg-white/[0.015] text-center group hover:border-[#E4FF1A]/20 hover:bg-[#E4FF1A]/[0.02] transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-[#E4FF1A]/[0.06] flex items-center justify-center mx-auto mb-3 group-hover:bg-[#E4FF1A]/[0.12] transition-colors duration-300">
                <benefit.icon className="w-5 h-5 text-[#E4FF1A]/70 group-hover:text-[#E4FF1A] transition-colors" />
              </div>
              <h4 className="text-white font-medium text-sm mb-1.5">
                {benefit.title}
              </h4>
              <p className="text-[#666] text-xs leading-relaxed">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Action Card */}
        <div className="join-action w-full glass-strong rounded-2xl p-8 md:p-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left: Info */}
            <div className="flex flex-col gap-3 text-center lg:text-left">
              <h3 className="text-xl md:text-2xl font-heading text-white">
                立即投递，开启你的未来
              </h3>

              <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-[#888]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E4FF1A]/60" />
                  <span>广州市黄埔区知明路72号</span>
                </div>
                <div className="hidden sm:block w-px h-3 bg-[#333]" />
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E4FF1A]/60" />
                  <span>番禺区大学城外环西路230号</span>
                </div>
              </div>

              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Mail className="w-4 h-4 text-[#E4FF1A]/60" />
                <span className="font-mono-tag text-[#E4FF1A] text-sm">
                  {email}
                </span>
              </div>
            </div>

            {/* Right: CTAs */}
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${email}?subject=应聘岗位-姓名-最高学历-毕业院校`}
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#E4FF1A] text-[#050505] font-semibold rounded-xl hover:bg-[#d4ef1a] hover:shadow-[0_0_30px_rgba(228,255,26,0.3)] transition-all duration-300"
              >
                投递简历
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#2a2a2a] text-white rounded-xl hover:border-[#E4FF1A]/40 hover:text-[#E4FF1A] transition-all duration-300"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#36B37E]" />
                    <span className="font-mono-tag text-[#36B37E]">
                      已复制
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="font-mono-tag">复制邮箱</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent my-6" />

          {/* Email subject format hint */}
          <div className="text-center">
            <p className="text-[#666] text-xs">
              邮件主题格式：
              <span className="font-mono-tag text-[#888] ml-1">
                应聘岗位 - 姓名 - 最高学历 - 毕业院校
              </span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 text-center">
          <p className="text-[#444] text-xs font-mono-tag tracking-wider">
            广东铭昕科技有限公司 · 广州大学应急安全创新研究院
          </p>
          <p className="text-[#333] text-xs mt-2">
            携手共创智能未来 · 用科技守护生命与安全
          </p>
        </div>
      </div>
    </section>
  );
}
