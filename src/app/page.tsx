'use client';

import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './page.module.css';

type Project = {
  id: number;
  title: string;
  category: 'Web' | 'Product' | 'Brand';
  year: string;
  number: string;
  accent: string;
  cover: string;
  shots: string[];
  summary: string;
  role: string;
  stack: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: 'Morrow / Finance',
    category: 'Product',
    year: '2026',
    number: '001',
    accent: '#b9ff66',
    cover: 'https://picsum.photos/seed/morrow-dashboard/1600/1000',
    shots: [
      'https://picsum.photos/seed/morrow-dashboard/1800/1100',
      'https://picsum.photos/seed/morrow-mobile/1800/1100',
      'https://picsum.photos/seed/morrow-system/1800/1100',
    ],
    summary: 'A calmer way for independent teams to see, understand, and act on their finances.',
    role: 'Product design · Frontend',
    stack: 'Next.js · Motion · Data viz',
  },
  {
    id: 2,
    title: 'Nocturne / Studio',
    category: 'Web',
    year: '2026',
    number: '002',
    accent: '#ff654f',
    cover: 'https://picsum.photos/seed/nocturne-studio/1600/1000',
    shots: [
      'https://picsum.photos/seed/nocturne-studio/1800/1100',
      'https://picsum.photos/seed/nocturne-type/1800/1100',
      'https://picsum.photos/seed/nocturne-work/1800/1100',
    ],
    summary: 'A cinematic portfolio for a small film studio, built around rhythm and dramatic scale.',
    role: 'Creative direction · Development',
    stack: 'Next.js · GSAP · CMS',
  },
  {
    id: 3,
    title: 'Field Notes / 04',
    category: 'Brand',
    year: '2025',
    number: '003',
    accent: '#61a8ff',
    cover: 'https://picsum.photos/seed/field-notes/1600/1000',
    shots: [
      'https://picsum.photos/seed/field-notes/1800/1100',
      'https://picsum.photos/seed/field-print/1800/1100',
      'https://picsum.photos/seed/field-editorial/1800/1100',
    ],
    summary: 'A living visual system for stories gathered outside—part archive, part field journal.',
    role: 'Identity · Digital',
    stack: 'Art direction · Type · Web',
  },
  {
    id: 4,
    title: 'Kinetic / Objects',
    category: 'Web',
    year: '2025',
    number: '004',
    accent: '#f1df51',
    cover: 'https://picsum.photos/seed/kinetic-objects/1600/1000',
    shots: [
      'https://picsum.photos/seed/kinetic-objects/1800/1100',
      'https://picsum.photos/seed/kinetic-detail/1800/1100',
      'https://picsum.photos/seed/kinetic-grid/1800/1100',
    ],
    summary: 'An experimental catalog where every object has weight, sound, and responsive motion.',
    role: 'Interaction · Development',
    stack: 'WebGL · GSAP · Next.js',
  },
  {
    id: 5,
    title: 'Forma / Living',
    category: 'Brand',
    year: '2025',
    number: '005',
    accent: '#ea9fff',
    cover: 'https://picsum.photos/seed/forma-living/1600/1000',
    shots: [
      'https://picsum.photos/seed/forma-living/1800/1100',
      'https://picsum.photos/seed/forma-space/1800/1100',
      'https://picsum.photos/seed/forma-material/1800/1100',
    ],
    summary: 'A tactile identity for flexible furniture that changes as quickly as the room around it.',
    role: 'Strategy · Identity · Web',
    stack: 'Design system · Commerce',
  },
  {
    id: 6,
    title: 'Atlas / Signals',
    category: 'Product',
    year: '2024',
    number: '006',
    accent: '#ff855f',
    cover: 'https://picsum.photos/seed/atlas-signals/1600/1000',
    shots: [
      'https://picsum.photos/seed/atlas-signals/1800/1100',
      'https://picsum.photos/seed/atlas-map/1800/1100',
      'https://picsum.photos/seed/atlas-data/1800/1100',
    ],
    summary: 'A visual intelligence workspace that turns a noisy stream of signals into a clear map.',
    role: 'UX · Product design',
    stack: 'Research · Prototyping · React',
  },
];

const filters = ['All', 'Web', 'Product', 'Brand'] as const;

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);

  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .from('[data-nav]', { y: -24, opacity: 0, duration: 0.7 })
        .from('[data-hero-line]', { yPercent: 115, duration: 1, stagger: 0.1 }, '-=0.25')
        .from('[data-hero-meta]', { y: 18, opacity: 0, duration: 0.65, stagger: 0.08 }, '-=0.45')
        .from('[data-card]', { y: 60, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.2');
    }, root);
    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    if (!grid.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      grid.current.querySelectorAll('[data-card]'),
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'power3.out', clearProps: 'all' },
    );
  }, [filter]);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', closeOnEscape);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo('[data-project-panel]', { yPercent: 100 }, { yPercent: 0, duration: 0.85, ease: 'power4.inOut' });
    }
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selected]);

  const showSlide = (direction: number) => {
    if (!selected) return;
    const next = (slide + direction + selected.shots.length) % selected.shots.length;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSlide(next);
      return;
    }
    gsap.to('[data-project-image]', {
      opacity: 0,
      x: direction * -24,
      duration: 0.2,
      onComplete: () => {
        setSlide(next);
        gsap.fromTo('[data-project-image]', { opacity: 0, x: direction * 24 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' });
      },
    });
  };

  return (
    <main className={styles.page} ref={root}>
      <div className={styles.noise} aria-hidden="true" />
      <nav className={styles.nav} data-nav>
        <a className={styles.brand} href="#top" aria-label="Project Vault home">
          <span className={styles.pixelMark} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
          <span>Project Vault®</span>
        </a>
        <div className={styles.navCenter}><span>Selected work</span><span>2024—26</span></div>
        <a className={styles.contact} href="mailto:hello@example.com">Let&apos;s talk <span>↗</span></a>
      </nav>

      <header className={styles.hero} id="top">
        <div className={styles.eyebrow} data-hero-meta>
          <span>Independent designer &amp; developer</span>
          <span className={styles.status}><i /> Available for selected work</span>
        </div>
        <h1 className={styles.title} aria-label="Ideas made visible">
          <span className={styles.lineMask}><span data-hero-line>Ideas made</span></span>
          <span className={`${styles.lineMask} ${styles.indented}`}><span data-hero-line><em>visible.</em></span></span>
        </h1>
        <div className={styles.heroFoot} data-hero-meta>
          <p>A visual archive of digital products, identities, and websites—built to be explored, not just scrolled.</p>
          <a href="#projects" className={styles.scrollCue}><span>↓</span> Explore the work</a>
        </div>
      </header>

      <section className={styles.work} id="projects">
        <div className={styles.workHeader}>
          <div><span className={styles.sectionNo}>[01]</span><h2>Project index</h2></div>
          <div className={styles.filters} aria-label="Filter projects">
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={filter === item ? styles.activeFilter : ''} aria-pressed={filter === item}>
                {item}<sup>{item === 'All' ? projects.length : projects.filter((project) => project.category === item).length}</sup>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid} ref={grid}>
          {visibleProjects.map((project, index) => (
            <article className={`${styles.card} ${index % 3 === 0 ? styles.wide : ''}`} key={project.id} data-card>
              <button className={styles.cardButton} onClick={() => { setSlide(0); setSelected(project); }} aria-label={`Open ${project.title} case study`}>
                <div className={styles.cardVisual}>
                  <Image
                    src={project.cover}
                    alt={`${project.title} project preview`}
                    fill
                    loading={index < 2 ? 'eager' : 'lazy'}
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                  <div className={styles.colorWash} style={{ '--accent': project.accent } as React.CSSProperties} />
                  <div className={styles.openLabel}><span>View project</span><b>↗</b></div>
                  <span className={styles.cardNumber}>{project.number}</span>
                </div>
                <div className={styles.cardInfo}>
                  <h3>{project.title}</h3>
                  <div><span>{project.category}</span><span>{project.year}</span></div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.manifesto}>
        <span className={styles.sectionNo}>[02]</span>
        <p>Every project deserves more than a thumbnail. This archive turns process, motion, and final screens into a <em>story worth remembering.</em></p>
        <div className={styles.pixelRule} aria-hidden="true" />
      </section>

      <footer className={styles.footer}>
        <p>Have something interesting in mind?</p>
        <a href="mailto:hello@example.com">Start a project <span>↗</span></a>
        <div><span>© 2026 Project Vault</span><a href="#top">Back to top ↑</a></div>
      </footer>

      {selected && (
        <div className={styles.projectOverlay} role="dialog" aria-modal="true" aria-label={`${selected.title} case study`}>
          <div className={styles.projectPanel} data-project-panel>
            <div className={styles.panelNav}>
              <div className={styles.panelTitle}><span>{selected.number}</span><strong>{selected.title}</strong></div>
              <button onClick={() => setSelected(null)} className={styles.closeButton} aria-label="Close project">Close <span>×</span></button>
            </div>
            <div className={styles.projectStage}>
              <Image key={selected.shots[slide]} data-project-image src={selected.shots[slide]} alt={`${selected.title}, screenshot ${slide + 1}`} fill priority sizes="100vw" />
              <button className={`${styles.galleryArrow} ${styles.arrowLeft}`} onClick={() => showSlide(-1)} aria-label="Previous image">←</button>
              <button className={`${styles.galleryArrow} ${styles.arrowRight}`} onClick={() => showSlide(1)} aria-label="Next image">→</button>
              <div className={styles.slideCount}>{String(slide + 1).padStart(2, '0')} / {String(selected.shots.length).padStart(2, '0')}</div>
            </div>
            <div className={styles.projectDetails}>
              <div><span>Project</span><h2>{selected.title}</h2></div>
              <div><span>Overview</span><p>{selected.summary}</p></div>
              <div><span>Role</span><p>{selected.role}</p><span>Stack</span><p>{selected.stack}</p></div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
