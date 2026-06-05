import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

function AnimatedOrb() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
      {/* Stars */}
      {Array.from({ length: 80 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}

      {/* Outer glow rings */}
      {[280, 230, 190].map((size, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-violet-500/20"
          style={{ width: size, height: size }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360, scale: [1, 1.05, 1] }}
          transition={{
            rotate: { duration: 12 + i * 4, repeat: Infinity, ease: 'linear' },
            scale: { duration: 3 + i, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      ))}

      {/* Orbiting dot on outer ring */}
      <motion.div
        className="absolute"
        style={{ width: 280, height: 280 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_4px_rgba(6,182,212,0.7)]" />
      </motion.div>

      {/* Orbiting dot on inner ring */}
      <motion.div
        className="absolute"
        style={{ width: 190, height: 190 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_10px_3px_rgba(236,72,153,0.7)]" />
      </motion.div>

      {/* Core orb */}
      <motion.div
        animate={{ y: [-12, 12, -12], scale: [1, 1.04, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {/* Core glow */}
        <div className="absolute inset-0 rounded-full bg-violet-600/30 blur-2xl scale-150" />
        {/* Orb body */}
        <div
          className="relative w-36 h-36 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #a78bfa 0%, #7c3aed 40%, #050816 80%)',
            boxShadow: '0 0 60px 20px rgba(139,92,246,0.4), inset 0 0 30px rgba(139,92,246,0.3)',
          }}
        >
          {/* Wireframe overlay */}
          <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100">
            <ellipse cx="50" cy="50" rx="49" ry="20" fill="none" stroke="#c4b5fd" strokeWidth="0.8" />
            <ellipse cx="50" cy="50" rx="49" ry="35" fill="none" stroke="#c4b5fd" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="49" fill="none" stroke="#c4b5fd" strokeWidth="0.8" />
            <line x1="1" y1="50" x2="99" y2="50" stroke="#c4b5fd" strokeWidth="0.5" />
            <line x1="50" y1="1" x2="50" y2="99" stroke="#c4b5fd" strokeWidth="0.5" />
          </svg>
        </div>
      </motion.div>

      {/* Floating particles */}
      {[
        { x: -180, y: -80, color: 'bg-violet-400', size: 'w-2 h-2' },
        { x: 160, y: -100, color: 'bg-cyan-400', size: 'w-1.5 h-1.5' },
        { x: -140, y: 120, color: 'bg-pink-500', size: 'w-2 h-2' },
        { x: 180, y: 90, color: 'bg-violet-300', size: 'w-1 h-1' },
        { x: 60, y: -160, color: 'bg-emerald-400', size: 'w-1.5 h-1.5' },
        { x: -60, y: 170, color: 'bg-cyan-300', size: 'w-1 h-1' },
      ].map((p, i) => (
        <motion.div
          key={i}
          className={`absolute ${p.size} ${p.color} rounded-full`}
          style={{ x: p.x, y: p.y, filter: 'blur(0.5px)' }}
          animate={{ y: [p.y - 10, p.y + 10, p.y - 10], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Background gradient blobs */}
      <div className="absolute w-96 h-96 rounded-full bg-violet-900/20 blur-3xl -top-20 -left-20" />
      <div className="absolute w-80 h-80 rounded-full bg-cyan-900/15 blur-3xl -bottom-10 -right-10" />
    </div>
  );
}

export default function HeroSection() {
  const [typedText, setTypedText] = useState('');
  const roles = [
    'B.Tech CSE Student',
    'E-Cell President',
    'Embedded Systems Builder',
    'IoT Engineer',
    'AI/ML Enthusiast',
    'Problem Solver',
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length - 1));
        if (typedText.length <= 1) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
        if (typedText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 100);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 60% 40%, #1e1040 0%, #050816 60%)' }}
    >
      {/* Animated orb scene */}
      <AnimatedOrb />

      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background z-[1] pointer-events-none" />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-primary font-mono tracking-widest uppercase mb-4 text-sm md:text-base"
          >
            WELCOME TO MY CREATIVE SPACE | I AM
          </motion.p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight">
            Sumit{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400">
              Kumar
            </span>
          </h1>

          <div className="h-8 md:h-12 mb-8">
            <p className="text-xl md:text-3xl text-muted-foreground font-light">
              <span className="text-white">{typedText}</span>
              <span className="animate-pulse text-primary">|</span>
            </p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Building the future where{' '}
            <span className="text-violet-400 font-medium">code</span> meets{' '}
            <span className="text-cyan-400 font-medium">circuits</span>. Blending embedded
            systems, IoT, and AI into real-world solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3 rounded-full bg-violet-600 text-white font-medium transition-all duration-300 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.7)] hover:bg-violet-500"
              data-testid="hero-btn-projects"
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3 rounded-full border border-white/20 text-white font-medium hover:border-violet-500/60 hover:bg-white/5 transition-all duration-300"
              data-testid="hero-btn-contact"
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-center gap-6"
          >
            <SocialLink href="https://github.com/sumitkumar9557" icon={<Github size={20} />} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/sumit-kumar-620438262/" icon={<Linkedin size={20} />} label="LinkedIn" />
            <SocialLink href="mailto:kumarsumit98387@gmail.com" icon={<Mail size={20} />} label="Email" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 bg-violet-400 rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      className="p-3 rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:text-white hover:bg-violet-500/20 hover:border-violet-500/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300"
      aria-label={label}
      data-testid={`social-link-${label.toLowerCase()}`}
    >
      {icon}
    </motion.a>
  );
}
