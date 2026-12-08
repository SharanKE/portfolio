import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Layers, Sparkles } from 'lucide-react';
import Scene3D from './components/Scene3D';
import DockNav from './components/DockNav';
import ProjectModal from './components/ProjectModal';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  STATIONS,
} from './data/portfolioData';

export default function App() {
  const scrollRef = useRef(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeStation, setActiveStation] = useState('hero');
  const [activeSkillCategory, setActiveSkillCategory] = useState(SKILL_CATEGORIES[0].id);
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [exploded, setExploded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');
  const [typedText, setTypedText] = useState(PROFILE.roles[0]);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formNote, setFormNote] = useState(
    'Opens your email client directly addressed to sharanke252@gmail.com.'
  );

  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  // Sync scroll progress with 3D camera spline
  useEffect(() => {
    function onScroll() {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1);
      scrollRef.current = progress;
      setScrollPct(progress * 100);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active station tracking
  useEffect(() => {
    const els = STATIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStation(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Typed role animation
  useEffect(() => {
    if (reducedMotion) {
      setTypedText(PROFILE.roles[0]);
      return undefined;
    }
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer;

    function tick() {
      const current = PROFILE.roles[roleIdx];
      if (!deleting) {
        charIdx += 1;
        setTypedText(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timer = setTimeout(tick, 1700);
          return;
        }
        timer = setTimeout(tick, 52);
      } else {
        charIdx -= 1;
        setTypedText(current.slice(0, Math.max(charIdx, 0)));
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % PROFILE.roles.length;
          timer = setTimeout(tick, 320);
          return;
        }
        timer = setTimeout(tick, 28);
      }
    }

    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  function jumpToStation(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }

  async function handleCopy(key, val) {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      setCopiedKey(key);
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNote(`Opening your email app addressed to ${PROFILE.email}.`);
  }

  const activeSkillGroup =
    SKILL_CATEGORIES.find((c) => c.id === activeSkillCategory) || SKILL_CATEGORIES[0];
  const activeProject = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];
  const currentStationObj = STATIONS.find((s) => s.id === activeStation) || STATIONS[0];

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      <Scene3D
        scrollRef={scrollRef}
        activeSkillCategory={activeSkillCategory}
        activeProjectId={activeProjectId}
        exploded={exploded}
        setExploded={setExploded}
        reducedMotion={reducedMotion}
      />

      <DockNav activeStation={activeStation} onJump={jumpToStation} />

      <main className="story-layer">
        {/* 01 · HERO (Left card, Right 3D sculpture) */}
        <section id="hero" className="station station-left">
          <div className="rail-card">
            <div className="status-pill">
              <span className="pulse" />
              Open to Internships &amp; Software Engineering Roles
            </div>
            <h1 className="hero-title">
              {PROFILE.name}
              <br />
              <span className="grad">builds full-stack &amp; AI systems.</span>
            </h1>
            <div className="typed-line" aria-live="polite">
              &gt; {typedText}
              <span className="cursor" aria-hidden="true" />
            </div>
            <p className="lead">
              Computer Science &amp; Engineering undergraduate at PESITM, Shivamogga. I build
              end-to-end web platforms combining React, Node.js, real-time telemetry, and applied
              machine learning.
            </p>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => jumpToStation('projects')}
              >
                Explore 3D Projects <ArrowRight size={15} />
              </button>
              <a
                className="btn btn-secondary"
                href={PROFILE.vetaiRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                VetAI 360 Repo <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => jumpToStation('contact')}
              >
                Contact
              </button>
            </div>
            <div className="hint-strip">
              <div>
                <strong>Scroll</strong> to fly camera
              </div>
              <div>
                <strong>Move cursor</strong> to tilt 3D scenes
              </div>
              <div>
                <strong>Based in</strong> {PROFILE.location}
              </div>
            </div>
          </div>
        </section>

        {/* 02 · ABOUT (Left 3D Glass Portrait Slab, Right card) */}
        <section id="about" className="station station-right">
          <div className="rail-card">
            <div className="eyebrow">02 · About &amp; 3D Portrait</div>
            <h2 className="section-heading">
              Turning real-world constraints into reliable software.
            </h2>
            <p className="body-copy">
              I&apos;m a <strong>Computer Engineering undergraduate (Class of 2027)</strong> at{' '}
              {PROFILE.college}, grounded in data structures, algorithms, and full-stack software
              architecture.
            </p>
            <p className="body-copy">
              Most recently, I architected <strong>VetAI 360</strong>, a 4-tier smart veterinary
              platform unifying React, Node.js/Socket.IO, Python Flask ML inference, GIS routing, and
              WebRTC telemedicine. Move your cursor across the glass portrait frame to inspect its
              3D studio tilt.
            </p>
            <div className="stat-grid">
              {PROFILE.stats.map((st) => (
                <div key={st.label} className="stat-box">
                  <b>{st.value}</b>
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 · SKILLS (Left card, Right 3D Orbital Cluster) */}
        <section id="skills" className="station station-left">
          <div className="rail-card">
            <div className="eyebrow">03 · Technical Stack</div>
            <h2 className="section-heading">Interactive Skills Matrix</h2>
            <p className="body-copy">
              Select a domain below to highlight its corresponding orbital ring in the 3D cluster.
            </p>

            <div className="tab-strip" role="tablist" aria-label="Skill categories">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSkillCategory === cat.id}
                  className={`chip-tab ${activeSkillCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveSkillCategory(cat.id)}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="skill-list" role="tabpanel">
              {activeSkillGroup.items.map((item) => (
                <div key={item.name} className="skill-item">
                  <span>{item.name}</span>
                  <code>{item.detail}</code>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 · PROJECTS (Left 3D Stack/Pedestal, Right card) */}
        <section id="projects" className="station station-right">
          <div className="rail-card">
            <div className="eyebrow">04 · Selected Engineering Work</div>
            <div className="project-switcher" role="tablist" aria-label="Featured projects">
              {PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={activeProjectId === proj.id}
                  className={`chip-tab ${activeProjectId === proj.id ? 'active' : ''}`}
                  onClick={() => setActiveProjectId(proj.id)}
                >
                  {proj.id === 'vetai360'
                    ? 'VetAI 360'
                    : proj.id === 'pharmaflow'
                    ? 'Pharma Flow'
                    : 'QR Attendance'}
                </button>
              ))}
            </div>

            <span className="project-badge">{activeProject.badge}</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(22px, 2.5vw, 28px)' }}>
              {activeProject.title}
            </h2>
            <p className="body-copy">{activeProject.summary}</p>

            <ul className="project-points">
              {activeProject.highlights.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>

            <div className="tag-row">
              {activeProject.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="btn-row">
              {activeProject.hasModal && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setModalOpen(true)}
                >
                  Architecture Breakdown <ArrowUpRight size={15} />
                </button>
              )}
              {activeProject.repoUrl && (
                <a
                  className="btn btn-secondary"
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Source <ArrowUpRight size={15} />
                </a>
              )}
            </div>

            {activeProject.id === 'vetai360' && (
              <div className="interactive-banner">
                <span>
                  <Layers size={14} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                  Hover the 3D stack or toggle layers:
                </span>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => setExploded((v) => !v)}
                >
                  {exploded ? 'Collapse Tiers' : 'Explode 4 Tiers'}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 05 · EDUCATION & CREDENTIALS (Left card, Right 3D Spine) */}
        <section id="experience" className="station station-left">
          <div className="rail-card">
            <div className="eyebrow">05 · Education &amp; Credentials</div>
            <h2 className="section-heading">Academic Foundation &amp; Certifications</h2>

            <div className="timeline">
              {EDUCATION.map((ed) => (
                <div key={ed.title} className="timeline-item">
                  <div className="timeline-head">
                    <span className="timeline-tag">{ed.tag}</span>
                    <span className="timeline-period">{ed.period}</span>
                  </div>
                  <div className="timeline-title">{ed.title}</div>
                  <div className="timeline-org">{ed.org}</div>
                  {ed.note && <p className="timeline-note">{ed.note}</p>}
                </div>
              ))}
            </div>

            <div className="cert-row">
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} className="cert-pill">
                  <div>
                    <strong>{c.title}</strong> · {c.issuer}
                  </div>
                  <span>{c.year}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 · CONTACT (Left 3D Beacon, Right card) */}
        <section id="contact" className="station station-right">
          <div className="rail-card">
            <div className="eyebrow">06 · Contact</div>
            <h2 className="section-heading">Let&apos;s build something together</h2>
            <p className="body-copy">
              Available for software engineering internships, full-stack projects, and technical
              collaborations.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <div className="contact-meta">
                  <small>Email</small>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </div>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => handleCopy('email', PROFILE.email)}
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check size={12} style={{ verticalAlign: 'middle' }} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} style={{ verticalAlign: 'middle' }} /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-row">
                <div className="contact-meta">
                  <small>Phone</small>
                  <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
                </div>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check size={12} style={{ verticalAlign: 'middle' }} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} style={{ verticalAlign: 'middle' }} /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-row">
                <div className="contact-meta">
                  <small>GitHub</small>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                    github.com/SharanKE
                  </a>
                </div>
                <a
                  className="mini-btn"
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open ↗
                </a>
              </div>

              <div className="contact-row">
                <div className="contact-meta">
                  <small>LinkedIn</small>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/sharan-k-e-086068296
                  </a>
                </div>
                <a
                  className="mini-btn"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open ↗
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleFormSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                required
              />
              <input
                type="email"
                placeholder="you@company.com"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                required
              />
              <textarea
                placeholder="Tell me about the role or project..."
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                required
              />
              <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                Send via Email Client <ArrowUpRight size={15} />
              </button>
              <div className="form-note" aria-live="polite">
                {formNote}
              </div>
            </form>
          </div>
        </section>
      </main>

      <div className="hud-status" aria-hidden="true">
        <Sparkles size={13} color="#6344f5" />
        <span>{currentStationObj.label}</span>
      </div>

      <ProjectModal
        project={PROJECTS[0]}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
