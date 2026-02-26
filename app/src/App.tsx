import { useEffect, useState, useRef } from 'react';
import { 
  Github, 
  Star, 
  GitFork, 
  Code2, 
  Trophy, 
  Zap, 
  Target, 
  Cpu,
  Mail,
  Linkedin,
  Gamepad2,
  Terminal,
  Binary,
  Database,
  Brain,
  Sparkles,
  TrendingUp,
  Users
} from 'lucide-react';

// Particle Background Component
const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      char: string;
    }> = [];

    const chars = ['0', '1', '{', '}', '<', '>', '/', '*', '#', '$'];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 14 + 10,
        char: chars[Math.floor(Math.random() * chars.length)]
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.font = `${p.size}px 'VT323'`;
        ctx.fillStyle = 'rgba(0, 255, 65, 0.3)';
        ctx.fillText(p.char, p.x, p.y);
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

// Typing Effect Hook
const useTypingEffect = (text: string, speed: number = 50) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayedText, isComplete };
};

// Hero Section
const HeroSection = () => {
  const { displayedText, isComplete } = useTypingEffect('AVANISH RAO', 100);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden grid-bg">
      <div className="text-center z-10 px-4">
        {/* Avatar Container */}
        <div className="mb-8 relative inline-block">
          <div className="w-40 h-40 mx-auto relative">
            {/* Animated Rings */}
            <div className="absolute inset-0 border-4 border-[#00ff41] animate-pulse rounded-lg rotate-3" />
            <div className="absolute inset-0 border-4 border-[#ff00ff] animate-pulse rounded-lg -rotate-3" />
            
            {/* Avatar */}
            <div className="w-full h-full bg-[#1a1a2e] border-4 border-[#00ff41] rounded-lg flex items-center justify-center relative overflow-hidden">
              <Gamepad2 className="w-20 h-20 text-[#00ff41] floating" />
              
              {/* Level Badge */}
              <div className="absolute -top-3 -right-3 level-badge">
                LVL 42
              </div>
            </div>
          </div>
        </div>

        {/* Name with Typing Effect */}
        <h1 className="text-4xl md:text-6xl mb-4 text-[#00ff41] neon-text">
          {displayedText}
          {!isComplete && <span className="animate-pulse">█</span>}
        </h1>

        {/* Class/Role */}
        <p className="text-xl md:text-2xl text-[#ff00ff] mb-6 font-['VT323']">
          {'>'} FULL STACK DATA SCIENTIST & AI ENGINEER
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8">
          <div className="bg-[#1a1a2e] border-2 border-[#00ff41] px-4 py-2">
            <span className="text-[#00ff41] text-sm">HP</span>
            <div className="w-24 h-4 bg-[#0a0a0f] border border-[#00ff41] mt-1">
              <div className="h-full bg-gradient-to-r from-[#00ff41] to-[#00ffff] w-[95%]" />
            </div>
          </div>
          <div className="bg-[#1a1a2e] border-2 border-[#ff00ff] px-4 py-2">
            <span className="text-[#ff00ff] text-sm">MP</span>
            <div className="w-24 h-4 bg-[#0a0a0f] border border-[#ff00ff] mt-1">
              <div className="h-full bg-gradient-to-r from-[#ff00ff] to-[#00ffff] w-[88%]" />
            </div>
          </div>
          <div className="bg-[#1a1a2e] border-2 border-[#00ffff] px-4 py-2">
            <span className="text-[#00ffff] text-sm">XP</span>
            <div className="w-24 h-4 bg-[#0a0a0f] border border-[#00ffff] mt-1">
              <div className="h-full bg-gradient-to-r from-[#00ffff] to-[#ffff00] w-[72%]" />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/AvanishRao"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn flex items-center gap-2"
          >
            <Github className="w-4 h-4" />
            VIEW QUEST LOG
          </a>
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="retro-btn bg-[#ff00ff] flex items-center gap-2"
          >
            <Target className="w-4 h-4" />
            START QUEST
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="text-[#00ff41] text-sm mb-2">PRESS START</div>
          <div className="w-6 h-6 border-b-4 border-r-4 border-[#00ff41] rotate-45 mx-auto" />
        </div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { label: 'REPOSITORIES', value: 20, icon: Code2, color: '#00ff41' },
    { label: 'STARS EARNED', value: 6, icon: Star, color: '#ffff00' },
    { label: 'PROJECTS COMPLETED', value: 15, icon: Trophy, color: '#ff00ff' },
    { label: 'TECH STACKS', value: 12, icon: Cpu, color: '#00ffff' },
  ];

  const [animatedValues, setAnimatedValues] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          stats.forEach((stat, index) => {
            let current = 0;
            const increment = stat.value / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.value) {
                current = stat.value;
                clearInterval(timer);
              }
              setAnimatedValues((prev) => {
                const newValues = [...prev];
                newValues[index] = Math.floor(current);
                return newValues;
              });
            }, 30);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl text-[#00ff41] mb-12 text-center neon-text">
          {'>>'} PLAYER STATS {'<<'}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-[#1a1a2e] border-4 border-[#00ff41] p-6 text-center project-card"
            >
              <stat.icon
                className="w-8 h-8 mx-auto mb-4"
                style={{ color: stat.color }}
              />
              <div
                className="text-4xl font-bold mb-2"
                style={{ color: stat.color, fontFamily: 'Press Start 2P' }}
              >
                {animatedValues[index]}
              </div>
              <div className="text-[#6b7280] text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Section
const ProjectsSection = () => {
  const projects = [
    {
      name: 'Data Analytics for Blitz',
      description: 'Gaming café analytics platform with churn prediction, revenue optimization, and game recommendation engine.',
      tech: ['Python', 'Pandas', 'Machine Learning', 'Data Viz'],
      icon: Database,
      color: '#00ff41',
      level: 'EPIC',
      xp: 2500,
      github: 'https://github.com/AvanishRao/Data-Analytics-for-Blitz',
      features: ['Churn Prediction', 'Revenue Optimization', 'Game Recommendations']
    },
    {
      name: 'FashionGAN',
      description: 'AI-driven fashion design using Generative Adversarial Networks to create original clothing designs.',
      tech: ['PyTorch', 'DCGAN', 'Computer Vision', 'Deep Learning'],
      icon: Sparkles,
      color: '#ff00ff',
      level: 'LEGENDARY',
      xp: 3500,
      github: 'https://github.com/AvanishRao/Fashion-Design',
      features: ['GAN Architecture', 'Image Generation', 'Fashion Design']
    },
    {
      name: 'AutoMailer',
      description: 'AI-powered email marketing automation with personalization, A/B testing, and campaign analytics.',
      tech: ['Python', 'Streamlit', 'AI/ML', 'APIs'],
      icon: Mail,
      color: '#00ffff',
      level: 'RARE',
      xp: 1800,
      github: 'https://github.com/AvanishRao/AutoMailer',
      features: ['AI Personalization', 'A/B Testing', 'Campaign Analytics']
    },
    {
      name: 'FairFederatedHealthcare-AI',
      description: 'Privacy-preserving federated learning framework for healthcare AI with fairness metrics.',
      tech: ['Python', 'Federated Learning', 'Healthcare AI', 'Fairness'],
      icon: Brain,
      color: '#ffff00',
      level: 'MYTHIC',
      xp: 5000,
      github: 'https://github.com/AvanishRao/FairFederatedHealthcare-AI',
      features: ['Privacy-Preserving', 'Fairness Metrics', 'Multimodal Fusion']
    },
    {
      name: 'Web Scraping & Analysis',
      description: 'Advanced web scraping system with data extraction, processing, and comprehensive analysis.',
      tech: ['Python', 'Jupyter', 'BeautifulSoup', 'Pandas'],
      icon: Terminal,
      color: '#ff0040',
      level: 'RARE',
      xp: 1500,
      github: 'https://github.com/AvanishRao/Web-Scraping-and-Analysis',
      features: ['Data Extraction', 'Web Scraping', 'Analysis']
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl text-[#00ff41] mb-4 text-center neon-text">
          {'>>'} QUEST LOG {'<<'}
        </h2>
        <p className="text-center text-[#6b7280] mb-12 font-['VT323'] text-xl">
          Select a quest to view details
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="project-card bg-[#1a1a2e] border-4 relative overflow-hidden group"
              style={{ borderColor: project.color }}
            >
              {/* Level Badge */}
              <div
                className="absolute top-4 right-4 px-3 py-1 text-xs font-bold"
                style={{
                  background: project.color,
                  color: '#0a0a0f',
                  fontFamily: 'Press Start 2P',
                  clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)'
                }}
              >
                {project.level}
              </div>

              <div className="p-6">
                {/* Icon */}
                <div
                  className="w-16 h-16 border-4 flex items-center justify-center mb-4"
                  style={{ borderColor: project.color }}
                >
                  <project.icon className="w-8 h-8" style={{ color: project.color }} />
                </div>

                {/* Title */}
                <h3
                  className="text-lg mb-2 glitch"
                  style={{ color: project.color, fontFamily: 'Press Start 2P' }}
                >
                  {project.name}
                </h3>

                {/* Description */}
                <p className="text-[#6b7280] text-sm mb-4 font-['VT323'] text-lg leading-relaxed">
                  {project.description}
                </p>

                {/* XP Reward */}
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-4 h-4 text-[#ffff00]" />
                  <span className="text-[#ffff00] text-sm">+{project.xp} XP</span>
                </div>

                {/* Features */}
                <div className="mb-4">
                  {project.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-xs text-[#6b7280] mb-1">
                      <Target className="w-3 h-3" style={{ color: project.color }} />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 border"
                      style={{
                        borderColor: project.color,
                        color: project.color,
                        background: `${project.color}20`
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 text-center block text-sm font-bold transition-all hover:opacity-80"
                  style={{
                    background: project.color,
                    color: '#0a0a0f',
                    fontFamily: 'Press Start 2P'
                  }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <Github className="w-4 h-4" />
                    VIEW CODE
                  </span>
                </a>
              </div>

              {/* Hover Glow Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${project.color}, transparent)`
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Section
const SkillsSection = () => {
  const skillCategories = [
    {
      name: 'COMBAT SKILLS',
      icon: Zap,
      color: '#ff0040',
      skills: [
        { name: 'Python', level: 95 },
        { name: 'Machine Learning', level: 90 },
        { name: 'Deep Learning', level: 85 },
        { name: 'Data Analysis', level: 92 },
      ]
    },
    {
      name: 'MAGIC SKILLS',
      icon: Sparkles,
      color: '#ff00ff',
      skills: [
        { name: 'PyTorch', level: 88 },
        { name: 'TensorFlow', level: 80 },
        { name: 'Computer Vision', level: 85 },
        { name: 'NLP', level: 78 },
      ]
    },
    {
      name: 'SUPPORT SKILLS',
      icon: Cpu,
      color: '#00ffff',
      skills: [
        { name: 'SQL', level: 90 },
        { name: 'Git/GitHub', level: 88 },
        { name: 'Docker', level: 75 },
        { name: 'Cloud (AWS/GCP)', level: 70 },
      ]
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl text-[#00ff41] mb-12 text-center neon-text">
          {'>>'} SKILL TREE {'<<'}
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="bg-[#1a1a2e] border-4 border-[#00ff41] p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <category.icon className="w-6 h-6" style={{ color: category.color }} />
                <h3
                  className="text-sm"
                  style={{ color: category.color, fontFamily: 'Press Start 2P' }}
                >
                  {category.name}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#00ff41] text-sm">{skill.name}</span>
                      <span className="text-[#6b7280] text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-4 bg-[#0a0a0f] border-2 border-[#00ff41]">
                      <div
                        className="h-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${category.color}, #00ff41)`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Achievements Section
const AchievementsSection = () => {
  const achievements = [
    { name: 'First Commit', description: 'Made your first commit', icon: GitFork, unlocked: true },
    { name: 'Star Collector', description: 'Earned 5+ stars', icon: Star, unlocked: true },
    { name: 'Repo Master', description: 'Created 20+ repositories', icon: Code2, unlocked: true },
    { name: 'AI Wizard', description: 'Built 3+ ML projects', icon: Brain, unlocked: true },
    { name: 'Open Source Hero', description: 'Contributed to open source', icon: Users, unlocked: false },
    { name: 'Trending', description: 'Had a trending repository', icon: TrendingUp, unlocked: false },
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl text-[#00ff41] mb-12 text-center neon-text">
          {'>>'} ACHIEVEMENTS {'<<'}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.name}
              className={`p-4 border-4 text-center transition-all ${
                achievement.unlocked
                  ? 'bg-[#1a1a2e] border-[#00ff41]'
                  : 'bg-[#0a0a0f] border-[#1a1a2e] opacity-50'
              }`}
            >
              <achievement.icon
                className={`w-8 h-8 mx-auto mb-2 ${
                  achievement.unlocked ? 'text-[#ffff00]' : 'text-[#6b7280]'
                }`}
              />
              <h4
                className={`text-xs mb-1 ${
                  achievement.unlocked ? 'text-[#00ff41]' : 'text-[#6b7280]'
                }`}
                style={{ fontFamily: 'Press Start 2P' }}
              >
                {achievement.name}
              </h4>
              <p className="text-[#6b7280] text-xs">{achievement.description}</p>
              {achievement.unlocked && (
                <div className="mt-2 text-[#ffff00] text-xs">✓ UNLOCKED</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl text-[#00ff41] mb-8 neon-text">
          {'>>'} JOIN MY PARTY {'<<'}
        </h2>

        <p className="text-[#6b7280] mb-8 font-['VT323'] text-xl">
          Looking for a skilled developer to join your quest?
          <br />
          Let&apos;s team up and create something epic!
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://github.com/AvanishRao"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn flex items-center gap-2"
          >
            <Github className="w-4 h-4" />
            GITHUB
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn bg-[#0077b5] flex items-center gap-2"
          >
            <Linkedin className="w-4 h-4" />
            LINKEDIN
          </a>
          <a
            href="mailto:contact@avanishrao.dev"
            className="retro-btn bg-[#ff0040] flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            EMAIL
          </a>
        </div>

        {/* Final Stats */}
        <div className="bg-[#1a1a2e] border-4 border-[#00ff41] p-8 inline-block">
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl text-[#00ff41] mb-2" style={{ fontFamily: 'Press Start 2P' }}>
                20+
              </div>
              <div className="text-[#6b7280] text-sm">QUESTS</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-[#ff00ff] mb-2" style={{ fontFamily: 'Press Start 2P' }}>
                100%
              </div>
              <div className="text-[#6b7280] text-sm">DEDICATION</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-[#00ffff] mb-2" style={{ fontFamily: 'Press Start 2P' }}>
                ∞
              </div>
              <div className="text-[#6b7280] text-sm">POTENTIAL</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t-4 border-[#00ff41]">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Binary className="w-5 h-5 text-[#00ff41]" />
          <span className="text-[#00ff41] text-sm" style={{ fontFamily: 'Press Start 2P' }}>
            AVANISH RAO
          </span>
          <Binary className="w-5 h-5 text-[#00ff41]" />
        </div>
        <p className="text-[#6b7280] text-sm">
          © 2026 - ALL RIGHTS RESERVED - PLAYER 1 READY
        </p>
        <div className="mt-4 text-[#00ff41] text-xs">
          {'>'} BUILT WITH REACT + TAILWIND + PIXEL MAGIC {'<'}
        </div>
      </div>
    </footer>
  );
};

// Main App
function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#00ff41] relative">
      <ParticleBackground />
      <div className="crt-overlay" />
      
      <main className="relative z-10">
        <HeroSection />
        <StatsSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
