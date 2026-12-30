'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { assetPath, type SkillItem } from '@/data/portfolio';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  borderBeam?: 'amber' | 'blue' | false;
  tiltMax?: number;
}

export function SpotlightCard({
  children,
  className = '',
  borderBeam = false,
  tiltMax = 3,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    setIsFine(
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFine || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setSpot({ x, y, active: true });
    setTilt({
      rx: ((y - cy) / cy) * -tiltMax,
      ry: ((x - cx) / cx) * tiltMax,
    });
  };

  const handleLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  const beamClass =
    borderBeam === 'amber'
      ? 'border-beam-amber animate-border-beam'
      : borderBeam === 'blue'
      ? 'border-beam-blue animate-border-beam'
      : 'border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.03]';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: spot.active
          ? `perspective(950px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className={`group relative overflow-hidden rounded-2xl backdrop-blur-md transition-[transform,box-shadow,border-color] duration-300 ease-out shadow-sm hover:shadow-xl dark:shadow-black/30 ${beamClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background:
            borderBeam === 'amber'
              ? `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(245, 158, 11, 0.16), transparent 65%)`
              : `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(59, 130, 246, 0.16), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

const METEORS = [
  { top: '-6%', left: '12%', delay: '0s', duration: '4.6s' },
  { top: '4%', left: '28%', delay: '1.3s', duration: '5.4s' },
  { top: '-8%', left: '44%', delay: '2.1s', duration: '4.2s' },
  { top: '10%', left: '58%', delay: '0.6s', duration: '6.0s' },
  { top: '-4%', left: '72%', delay: '3.0s', duration: '4.8s' },
  { top: '14%', left: '84%', delay: '1.8s', duration: '5.2s' },
  { top: '2%', left: '92%', delay: '0.9s', duration: '4.5s' },
  { top: '-10%', left: '62%', delay: '3.7s', duration: '5.8s' },
  { top: '18%', left: '36%', delay: '2.7s', duration: '5.0s' },
  { top: '6%', left: '78%', delay: '4.1s', duration: '4.9s' },
];

export function MeteorField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {METEORS.map((m, i) => (
        <span
          key={i}
          className="animate-meteor absolute h-[1.5px] w-24 rounded-full bg-gradient-to-r from-blue-400 via-sky-300 to-transparent opacity-0 shadow-[0_0_8px_rgba(56,189,248,0.6)] dark:from-sky-300 dark:via-indigo-400 dark:to-transparent"
          style={{
            top: m.top,
            left: m.left,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}
    </div>
  );
}

export function MagneticWrap({
  children,
  strength = 0.25,
  className = '',
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 320, damping: 20, mass: 0.5 });
  const y = useSpring(my, { stiffness: 320, damping: 20, mass: 0.5 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    my.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(text);
      return;
    }

    let i = 0;
    setDisplayed('');
    const timer = window.setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(timer);
      }
    }, 52);

    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span>
      {displayed}
      <span className="ml-0.5 inline-block h-[0.95em] w-[3px] translate-y-[0.08em] rounded-full bg-blue-500 animate-pulse align-baseline" />
    </span>
  );
}

function SkillPill({ skill }: { skill: SkillItem }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/85 px-5 py-3 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-blue-400/50 dark:hover:bg-white/[0.08]">
      <img
        src={assetPath(skill.src)}
        alt={skill.name}
        className={`h-7 w-7 object-contain ${skill.invertDark ? 'dark:invert dark:brightness-110' : ''}`}
      />
      <span className="whitespace-nowrap text-sm font-semibold text-slate-800 dark:text-slate-100">
        {skill.name}
      </span>
    </div>
  );
}

export function TechMarquee({ skills }: { skills: SkillItem[] }) {
  const rowA = skills.slice(0, 8);
  const rowB = skills.slice(8);

  return (
    <div className="marquee-group relative space-y-4 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max gap-4 animate-marquee-left">
        {[...rowA, ...rowA].map((skill, idx) => (
          <SkillPill key={`a-${skill.name}-${idx}`} skill={skill} />
        ))}
      </div>
      <div className="flex w-max gap-4 animate-marquee-right">
        {[...rowB, ...rowB].map((skill, idx) => (
          <SkillPill key={`b-${skill.name}-${idx}`} skill={skill} />
        ))}
      </div>
    </div>
  );
}
