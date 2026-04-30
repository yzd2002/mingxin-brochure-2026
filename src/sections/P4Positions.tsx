import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const positions = [
  {
    id: '01',
    title: '前端开发工程师',
    duties: [
      '空-天-地一体化智能感知平台、应急指挥系统、数字孪生平台的前端架构设计与开发',
      '大规模遥感数据、实景三维模型、实时视频流的高性能 WebGL/WebGPU 可视化',
      '复杂 AI 交互应用（可视化建模平台、大模型交互界面）的设计与实现',
    ],
    tags: ['TypeScript', 'Vue/React', 'WebGL', 'Three.js', 'Cesium', '微前端'],
    accent: '#E4FF1A',
  },
  {
    id: '02',
    title: '后端开发工程师',
    duties: [
      '构建高可用、高并发的空天地一体化后端服务平台与分布式架构',
      '海量多源异构数据（遥感影像、IoT传感器、实时视频流、机器人状态）的接入、清洗与实时处理',
      '微服务架构设计，无人机集群与机器人队伍的任务调度、协同控制与实时通信系统',
    ],
    tags: ['Java/Go/Python', 'Spring Cloud', 'Redis', 'Kafka', '微服务', 'AI工程化'],
    accent: '#4A9EFF',
  },
  {
    id: '03',
    title: 'AI 算法工程师',
    duties: [
      '行业大模型中台与智能感知中台的研发，应用于森林防火、危化品监测、防汛应急等核心场景',
      '多模态数据（卫星遥感、SAR、高光谱、视频、激光点云）的智能分析与融合算法研究',
      '应急垂直领域大模型研发，知识图谱构建、模型微调、RAG 与智能体应用创新',
    ],
    tags: ['PyTorch', '计算机视觉', 'NLP', '多模态', '大模型微调', '遥感解译'],
    accent: '#FF6B6B',
  },
  {
    id: '04',
    title: '具身智能机器人工程师',
    duties: [
      '具身智能中台研发，四足/轮式机器人的感知、决策、路径规划与运动控制算法',
      '多传感器融合（LiDAR、Camera、IMU、UWB）、SLAM、自主导航、动态避障系统',
      '多机器人系统（无人机/无人车/无人船）协同调度与群体智能算法',
    ],
    tags: ['ROS/ROS2', 'C++/Python', 'SLAM', '强化学习', '多智能体', '运动控制'],
    accent: '#A78BFA',
  },
];

export default function P4Positions() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pos-header-item',
        { y: -25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pos-header',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.pos-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pos-grid',
            start: 'top 80%',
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
      id="page-4"
      className="section-full flex flex-col items-center justify-center relative bg-[#050505] py-20"
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, #E4FF1A 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 max-w-7xl">
        {/* Header */}
        <div className="pos-header text-center mb-14">
          <div className="pos-header-item mb-5 flex items-center justify-center gap-3">
            <div className="h-[2px] w-8 bg-[#E4FF1A]" />
            <span className="font-mono-tag text-[#E4FF1A] tracking-widest">
              热招岗位
            </span>
            <div className="h-[2px] w-8 bg-[#E4FF1A]" />
          </div>

          <h2 className="pos-header-item text-4xl md:text-5xl lg:text-7xl font-display text-white leading-tight mb-4">
            四大核心技术方向
          </h2>

          <p className="pos-header-item text-[#888] text-base md:text-lg max-w-xl mx-auto">
            前端 · 后端 · AI算法 · 具身智能
            <br />
            <span className="text-[#b0b0b0]">
              诚邀心怀理想的你，加入这个独一无二的产学研用一体化平台
            </span>
          </p>
        </div>

        {/* Position Cards */}
        <div className="pos-grid grid grid-cols-1 md:grid-cols-2 gap-5">
          {positions.map((pos) => (
            <div
              key={pos.id}
              className="pos-card card-dark p-7 md:p-8 group relative overflow-hidden"
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 w-full h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(90deg, ${pos.accent}, transparent)`,
                }}
              />

              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <span
                    className="font-mono-tag text-2xl font-bold"
                    style={{ color: pos.accent, opacity: 0.4 }}
                  >
                    {pos.id}
                  </span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-heading text-white group-hover:text-white transition-colors">
                      {pos.title}
                    </h3>
                  </div>
                </div>
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0"
                  style={{ backgroundColor: `${pos.accent}15` }}
                >
                  <ArrowUpRight
                    className="w-4 h-4"
                    style={{ color: pos.accent }}
                  />
                </div>
              </div>

              {/* Duties */}
              <ul className="space-y-3 mb-6">
                {pos.duties.map((duty, i) => (
                  <li
                    key={i}
                    className="text-[#888] text-sm leading-relaxed flex items-start gap-3"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: pos.accent, opacity: 0.5 }}
                    />
                    {duty}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {pos.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono-tag border transition-all duration-300"
                    style={{
                      borderColor: `${pos.accent}15`,
                      color: `${pos.accent}99`,
                      backgroundColor: `${pos.accent}06`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Corner glow */}
              <div
                className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundColor: `${pos.accent}08` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
