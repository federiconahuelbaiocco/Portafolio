'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Download,
  Globe,
  GraduationCap,
  Layers,
  LayoutGrid,
  Lock,
  Menu,
  Moon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Target,
  X,
  Zap,
} from 'lucide-react';
import {
  assetPath,
  COPY,
  EMAIL_ADDRESS,
  PROJECTS,
  SKILLS,
  STATS_ENDPOINT,
  STATS_KEYS,
  STATS_NAMESPACE,
  TECH_GROUPS,
  type FilterKey,
  type Lang,
} from '@/data/portfolio';
import {
  MagneticWrap,
  MeteorField,
  SpotlightCard,
  TechMarquee,
  TypewriterText,
} from '@/components/Effects';

const NAV_IDS = ['presentacion', 'informacion', 'conocimientos', 'proyectos', 'contacto'] as const;
type NavId = (typeof NAV_IDS)[number];

const PILLAR_ICONS = [Building2, ShieldCheck, Smartphone, Zap];

const TECH_TONE_CLASSES: Record<string, string> = {
  emerald:
    'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25',
  blue:
    'bg-blue-500/10 text-blue-700 border-blue-500/25 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-400/25',
  cyan:
    'bg-cyan-500/10 text-cyan-700 border-cyan-500/25 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/25',
  slate:
    'bg-slate-500/10 text-slate-700 border-slate-500/25 dark:bg-white/10 dark:text-slate-200 dark:border-white/15',
};

async function fetchStat(action: 'get' | 'hit', key: string): Promise<number | null> {
  try {
    const url = new URL(STATS_ENDPOINT);
    url.searchParams.set('action', action);
    url.searchParams.set('key', key);
    url.searchParams.set('ns', STATS_NAMESPACE);
    const res = await fetch(url.toString(), { cache: 'no-store', keepalive: true });
    if (!res.ok) return null;
    const data = await res.json();
    const val = Number(data.value);
    return Number.isFinite(val) ? val : null;
  } catch {
    return null;
  }
}

export default function PortfolioApp() {
  const [lang, setLang] = useState<Lang>('es');
  const [dark, setDark] = useState(true);
  const [activeNav, setActiveNav] = useState<NavId>('presentacion');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [skillsView, setSkillsView] = useState<'marquee' | 'grid'>('marquee');
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [stats, setStats] = useState<{ visits: number | null; downloads: number | null }>({
    visits: null,
    downloads: null,
  });

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const t = COPY[lang];

  // Hydrate theme & language preferences
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme_pref_next_v1');
    const isDark = savedTheme === '0' ? false : true;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);

    const savedLang = localStorage.getItem('portfolio_lang_next_v1');
    if (savedLang === 'en' || savedLang === 'es') {
      setLang(savedLang);
      document.documentElement.lang = savedLang;
    }
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme_pref_next_v1', next ? '1' : '0');
  };

  const toggleLang = () => {
    const next: Lang = lang === 'es' ? 'en' : 'es';
    setLang(next);
    document.documentElement.lang = next;
    localStorage.setItem('portfolio_lang_next_v1', next);
  };

  // Active nav observer & back-to-top visibility
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavId;
            if (NAV_IDS.includes(id)) setActiveNav(id);
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    NAV_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // Hidden stats panel + shortcut Ctrl+Shift+L or #stats
  useEffect(() => {
    const refresh = async () => {
      const [visits, downloads] = await Promise.all([
        fetchStat('get', STATS_KEYS.visits),
        fetchStat('get', STATS_KEYS.downloads),
      ]);
      setStats({ visits, downloads });
    };

    const init = async () => {
      const counted = sessionStorage.getItem('stats_counted_next_v1');
      if (!counted) {
        sessionStorage.setItem('stats_counted_next_v1', '1');
        const visits = await fetchStat('hit', STATS_KEYS.visits);
        const downloads = await fetchStat('get', STATS_KEYS.downloads);
        setStats({ visits, downloads });
      } else {
        await refresh();
      }
    };
    init();

    if (window.location.hash === '#stats') setStatsOpen(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
        setStatsOpen((prev) => {
          if (!prev) refresh();
          return !prev;
        });
      }
    };
    const onHash = () => {
      if (window.location.hash === '#stats') {
        setStatsOpen(true);
        refresh();
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  const handleDownloadCv = () => {
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 3000);
    fetchStat('hit', STATS_KEYS.downloads).then((downloads) => {
      if (downloads !== null) setStats((s) => ({ ...s, downloads }));
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL_ADDRESS;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const navItems: { id: NavId; label: string }[] = [
    { id: 'presentacion', label: t.nav.home },
    { id: 'informacion', label: t.nav.about },
    { id: 'conocimientos', label: t.nav.skills },
    { id: 'proyectos', label: t.nav.projects },
    { id: 'contacto', label: t.nav.contact },
  ];

  const filterOptions: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.filters.all },
    { key: 'dotnet', label: t.filters.dotnet },
    { key: 'cpp', label: t.filters.cpp },
    { key: 'saas', label: t.filters.saas },
  ];

  const { featuredProjects, regularProjects } = useMemo(() => {
    const matches = PROJECTS.filter(
      (p) => filter === 'all' || p.categories.includes(filter)
    );
    return {
      featuredProjects: matches.filter((p) => p.featured),
      regularProjects: matches.filter((p) => !p.featured),
    };
  }, [filter]);

  const cvFile = lang === 'en' ? 'CV_Federico_Baiocco_EN.pdf' : 'CV_Federico_Baiocco_ES.pdf';

  return (
    <div className="relative min-h-screen">
      {/* Global top 2px spring progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400"
      />

      {/* Ambient background subtle mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(59,130,246,0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(59,130,246,0.16),transparent)]"
      />

      {/* Floating Glass Pill Navbar */}
      <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/75 px-4 py-2 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0d111a]/75 dark:shadow-black/40">
          {/* Brand monomark */}
          <a
            href="#presentacion"
            className="flex items-center gap-2 rounded-full pl-1 pr-2 text-sm font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-xs font-extrabold text-white shadow-sm">
              FB
            </span>
            <span className="hidden sm:inline">Federico Baiocco</span>
          </a>

          {/* Desktop Navigation Pills */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Principal">
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'text-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-blue-500/10 border border-blue-500/20 dark:bg-white/10 dark:border-white/15"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Cambiar idioma"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-bold text-slate-800 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-blue-600"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'es' ? 'EN' : 'ES'}</span>
            </button>

            <button
              type="button"
              onClick={toggleDark}
              aria-label="Cambiar tema claro u oscuro"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100/80 text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-amber-300 dark:hover:bg-white/10"
            >
              {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Abrir menú móvil"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100/80 text-slate-700 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#0d111a]/95"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                      activeNav === item.id
                        ? 'bg-blue-500/10 text-blue-600 dark:bg-white/10 dark:text-white'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* HERO SECTION                                                      */}
        {/* ================================================================ */}
        <section
          id="presentacion"
          className="relative mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 px-6 py-16 shadow-xl shadow-slate-900/5 backdrop-blur-sm sm:px-12 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#0c1018]/75 dark:shadow-black/40"
        >
          {/* Grid + Aurora + Aceternity Meteors */}
          <div aria-hidden="true" className="hero-grid-bg pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="animate-aurora pointer-events-none absolute left-1/2 -top-28 h-80 w-[34rem] rounded-full bg-gradient-to-tr from-blue-500/25 via-indigo-500/20 to-cyan-400/20 blur-3xl dark:from-blue-600/30 dark:via-indigo-500/20 dark:to-cyan-400/25"
          />
          <MeteorField />

          <div className="relative z-10 flex flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:gap-14">
            {/* Hero Copy */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {t.statusAvailable}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1] dark:text-white"
              >
                <TypewriterText text={t.welcome} />
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-5 text-base font-semibold sm:text-lg"
              >
                <span className="animate-shimmer-text bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent dark:from-sky-300 dark:via-blue-400 dark:to-indigo-300">
                  {t.heroRole}
                </span>
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="mt-1.5 text-sm text-slate-600 sm:text-base dark:text-slate-400"
              >
                {t.heroSpec}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
              >
                <MagneticWrap strength={0.2}>
                  <a
                    href="#proyectos"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:shadow-blue-600/40"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <span className="relative">{t.viewProjects}</span>
                    <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticWrap>

                <MagneticWrap strength={0.2}>
                  <a
                    href={assetPath(`/cv/${cvFile}`)}
                    download={cvFile}
                    onClick={handleDownloadCv}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition hover:border-blue-500 hover:bg-blue-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-blue-400/60 dark:hover:bg-white/[0.08]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{t.downloadCv}</span>
                  </a>
                </MagneticWrap>
              </motion.div>
            </div>

            {/* Orbital Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
              className="relative shrink-0"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/30 via-indigo-500/20 to-cyan-400/30 blur-2xl"
              />
              <div className="relative h-44 w-44 rounded-full p-[3px] sm:h-52 sm:w-52">
                <div
                  aria-hidden="true"
                  className="animate-ring-orbit absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#6366f1,#22d3ee,rgba(59,130,246,0.12),#3b82f6)]"
                />
                <img
                  src={assetPath('/img/foto-perfil1.jpeg')}
                  alt="Federico Baiocco"
                  className="relative z-10 h-full w-full rounded-full border-4 border-white object-cover shadow-2xl dark:border-[#0c1018]"
                />
              </div>
              <div className="mt-3 flex justify-center lg:hidden">
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Next.js · .NET · SaaS
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* SOBRE MÍ — BENTO GRID                                             */}
        {/* ================================================================ */}
        <section id="informacion" className="mt-24 scroll-mt-24">
          <SectionHeading title={t.aboutTitle} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {/* Bio wide card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="md:col-span-6"
            >
              <SpotlightCard className="p-7 sm:p-9" tiltMax={1.5}>
                <p className="text-lg font-medium leading-relaxed text-slate-800 sm:text-xl dark:text-slate-100">
                  {t.aboutLeadPrefix}
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text font-bold text-transparent dark:from-sky-300 dark:to-blue-400">
                    Federico Baiocco
                  </span>
                  {t.aboutLeadSuffix}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[15.5px] dark:text-slate-300/90">
                  {t.aboutBody}
                </p>
              </SpotlightCard>
            </motion.div>

            {/* Pillars subtitle */}
            <div className="md:col-span-6 pt-3">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400">
                <Sparkles className="h-3.5 w-3.5" />
                {t.pillarsTitle}
              </h3>
            </div>

            {/* 4 Pillars 2x2 Bento */}
            {t.pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="md:col-span-3"
                >
                  <SpotlightCard className="h-full p-6" tiltMax={2.5}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">
                          {pillar.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}

            {/* Core Technologies Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="md:col-span-6"
            >
              <SpotlightCard className="p-6 sm:p-8" tiltMax={1.5}>
                <h3 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">
                  {t.techTitle}
                </h3>
                <div className="space-y-4">
                  {TECH_GROUPS.map((group) => (
                    <div
                      key={group.label.es}
                      className="flex flex-col gap-2 sm:flex-row sm:items-center"
                    >
                      <span className="w-44 shrink-0 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {group.label[lang]}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${TECH_TONE_CLASSES[group.tone]}`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="md:col-span-3"
            >
              <SpotlightCard className="h-full p-6 sm:p-7" tiltMax={2.5}>
                <div className="mb-4 flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t.eduTitle}
                  </h3>
                </div>
                <div className="space-y-4">
                  {t.edu.map((ed) => (
                    <div
                      key={ed.deg}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3.5 dark:border-white/5 dark:bg-white/[0.02]"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{ed.deg}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{ed.inst}</p>
                      <p className="mt-1 font-mono text-[11px] text-blue-600 dark:text-sky-400">
                        {ed.date}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Objective */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="md:col-span-3"
            >
              <SpotlightCard className="h-full p-6 sm:p-7" tiltMax={2.5}>
                <div className="mb-4 flex items-center gap-2.5">
                  <Target className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t.objTitle}
                  </h3>
                </div>
                <p className="text-sm leading-7 text-slate-600 sm:text-[15px] dark:text-slate-300/90">
                  {t.objDesc}
                </p>
              </SpotlightCard>
            </motion.div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* APTITUDES — MARQUEE / 5x3 GRID TOGGLE                             */}
        {/* ================================================================ */}
        <section id="conocimientos" className="mt-24 scroll-mt-24">
          <SectionHeading title={t.skillsTitle} subtitle={t.skillsSubtitle} />

          <div className="mb-7 flex justify-center">
            <div className="inline-flex rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setSkillsView('marquee')}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  skillsView === 'marquee'
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {skillsView === 'marquee' && (
                  <motion.span
                    layoutId="skills-view-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                  />
                )}
                <Layers className="h-3.5 w-3.5" />
                {t.viewMarquee}
              </button>
              <button
                type="button"
                onClick={() => setSkillsView('grid')}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  skillsView === 'grid'
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {skillsView === 'grid' && (
                  <motion.span
                    layoutId="skills-view-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                  />
                )}
                <LayoutGrid className="h-3.5 w-3.5" />
                {t.viewGrid}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {skillsView === 'marquee' ? (
              <motion.div
                key="marquee"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <TechMarquee skills={SKILLS} />
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5"
              >
                {SKILLS.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.92, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.03 }}
                  >
                    <SpotlightCard
                      className="flex h-32 flex-col items-center justify-center gap-3 p-4"
                      tiltMax={5}
                    >
                      <img
                        src={assetPath(skill.src)}
                        alt={skill.name}
                        className={`h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110 ${
                          skill.invertDark ? 'dark:invert dark:brightness-110' : ''
                        }`}
                      />
                      <span className="text-center text-xs font-bold text-slate-800 dark:text-slate-100">
                        {skill.name}
                      </span>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ================================================================ */}
        {/* PROYECTOS — FLAGSHIP BORDER BEAM + ANIMATED FILTER GRID          */}
        {/* ================================================================ */}
        <section id="proyectos" className="mt-24 scroll-mt-24">
          <SectionHeading title={t.projectsTitle} />

          {/* Filter Bar with layoutId Spring Pill */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-slate-200 bg-white/80 p-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
              {filterOptions.map((opt) => {
                const isActive = filter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setFilter(opt.key)}
                    className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="filter-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/30"
                      />
                    )}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Flagship Row */}
          {featuredProjects.length > 0 && (
            <div className="mb-10">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                ★ {t.featuredLabel}
              </p>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {featuredProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 20, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="h-full"
                    >
                      <SpotlightCard
                        borderBeam={project.flagshipTone ?? 'blue'}
                        tiltMax={2}
                        className="h-full p-6 sm:p-7"
                      >
                        <div className="flex h-full flex-col">
                          <span
                            className={`mb-3 inline-flex w-fit items-center rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                              project.flagshipTone === 'amber'
                                ? 'border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                : 'border-blue-500/35 bg-blue-500/15 text-blue-700 dark:text-sky-300'
                            }`}
                          >
                            {project.pill[lang]}
                          </span>

                          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            {project.title[lang]}
                          </h3>

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 block overflow-hidden rounded-xl border border-black/10 bg-slate-900/5 dark:border-white/10 dark:bg-black/30"
                          >
                            <img
                              src={assetPath(project.img)}
                              alt={project.imgAlt}
                              className={`h-48 w-full transition-transform duration-500 group-hover:scale-105 ${
                                project.isCover ? 'object-cover' : 'object-contain p-3'
                              }`}
                            />
                          </a>

                          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            {project.description[lang]}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.techs.map((tech) => (
                              <span
                                key={tech}
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                  project.flagshipTone === 'amber'
                                    ? 'border-amber-600/25 bg-amber-500/10 text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200'
                                    : 'border-blue-600/25 bg-blue-500/10 text-blue-800 dark:border-sky-400/25 dark:bg-sky-500/10 dark:text-sky-200'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                            {project.privateRepo && (
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/30 bg-slate-500/10 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
                                <Lock className="h-3 w-3" />
                                {t.privateRepo}
                              </span>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 ${
                                  project.flagshipTone === 'amber'
                                    ? 'bg-gradient-to-r from-amber-600 to-orange-500 shadow-amber-600/25 hover:shadow-amber-600/40'
                                    : 'bg-gradient-to-r from-blue-600 to-cyan-600 shadow-blue-600/25 hover:shadow-blue-600/40'
                                }`}
                              >
                                {project.logo && (
                                  <img
                                    src={assetPath(project.logo)}
                                    alt=""
                                    className="h-5 w-5 rounded-full object-cover"
                                  />
                                )}
                                <span>{project.liveLabel?.[lang]}</span>
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Regular Repositories Grid */}
          {regularProjects.length > 0 && (
            <div>
              {featuredProjects.length > 0 && (
                <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  {t.moreLabel}
                </p>
              )}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {regularProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 18, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35 }}
                      className="h-full"
                    >
                      <SpotlightCard className="h-full p-5" tiltMax={3}>
                        <div className="flex h-full flex-col">
                          <span className="mb-3 inline-flex w-fit items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:border-sky-400/20 dark:bg-sky-500/10 dark:text-sky-300">
                            {project.pill[lang]}
                          </span>

                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 p-2 dark:border-white/10 dark:bg-white/[0.04]">
                              <img
                                src={assetPath(project.img)}
                                alt={project.imgAlt}
                                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                              />
                            </div>
                            <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-white">
                              {project.title[lang]}
                            </h3>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {project.description[lang]}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.techs.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {project.githubUrl && (
                            <div className="mt-auto pt-5">
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/5 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-sky-400/25 dark:bg-sky-500/5 dark:text-sky-300 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                              >
                                <span>{t.viewGithub}</span>
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            </div>
                          )}
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </section>

        {/* ================================================================ */}
        {/* CONTACTO                                                          */}
        {/* ================================================================ */}
        <section id="contacto" className="mt-24 scroll-mt-24">
          <SpotlightCard
            borderBeam="blue"
            tiltMax={1.2}
            className="mx-auto max-w-3xl p-8 text-center sm:p-12"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {t.contactTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.contactLead1}{' '}
              <strong className="text-slate-900 dark:text-white">{t.contactLead2}</strong>{' '}
              {t.contactLead3}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              {[
                {
                  href: 'https://www.linkedin.com/in/federico-nahuel-baiocco',
                  label: 'LinkedIn',
                  src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
                },
                {
                  href: 'https://github.com/federiconahuelbaiocco',
                  label: 'GitHub',
                  src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
                  invert: true,
                },
                {
                  href: `mailto:${EMAIL_ADDRESS}`,
                  label: 'Gmail',
                  src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
                },
                {
                  href: 'https://wa.me/541131722027',
                  label: 'WhatsApp',
                  src: 'https://img.icons8.com/color/48/000000/whatsapp--v1.png',
                },
              ].map((social) => (
                <MagneticWrap key={social.label} strength={0.32}>
                  <a
                    href={social.href}
                    target={social.href.startsWith('mailto') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm transition hover:border-blue-400/60 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.05] dark:hover:border-sky-400/50 dark:hover:bg-white/[0.1]"
                  >
                    <img
                      src={social.src}
                      alt={social.label}
                      className={`h-7 w-7 object-contain ${social.invert ? 'dark:invert' : ''}`}
                    />
                  </a>
                </MagneticWrap>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-slate-200 bg-slate-50/90 py-1.5 pl-4 pr-1.5 shadow-sm dark:border-white/10 dark:bg-black/30">
                <span className="truncate font-mono text-xs text-slate-700 sm:text-sm dark:text-slate-200">
                  {EMAIL_ADDRESS}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white transition ${
                    copied ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-500'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? t.copied : t.copy}
                </button>
              </div>
            </div>
          </SpotlightCard>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
        <p>&copy; 2026 Federico Nahuel Baiocco</p>
      </footer>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Volver arriba"
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-blue-500/30 bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-500"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* CV Download Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border border-emerald-400/30 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-2xl"
          >
            {t.toastCv}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Stats Panel (Ctrl+Shift+L or #stats) */}
      <AnimatePresence>
        {statsOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-6 z-50 w-64 rounded-2xl border border-white/15 bg-slate-900/95 p-4 text-slate-100 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-sm font-bold">{t.statsHeader}</span>
              <button
                type="button"
                onClick={() => setStatsOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">{t.statsVisits}</span>
                <strong className="font-mono">{stats.visits ?? '-'}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{t.statsDownloads}</span>
                <strong className="font-mono">{stats.downloads ?? '-'}</strong>
              </div>
              <p className="pt-2 text-[11px] text-slate-500">{t.statsHint}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="mb-10 text-center"
    >
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      <div className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
      {subtitle && (
        <p className="mt-4 text-sm text-slate-600 sm:text-base dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
