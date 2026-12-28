import "@fontsource-variable/jetbrains-mono/wght.css";
import "@fontsource-variable/work-sans/wght.css";
import "./site.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { commits, contact, projects, skills, slides } from "./data";
import { Opening, Profiles, ProjectSheet, Reel, viewers } from "./overlays";
import Window from "./Window";
import ThemeToggle from "./ThemeToggle";
import Hero from "./Hero";
import { Decode, ReadBar, Ticker, useSpotlight } from "./fx";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ease = [0.16, 1, 0.3, 1];
const MOVING = "(prefers-reduced-motion: no-preference)";

// Old page addresses still work: they scroll to the matching section.
const routes = {
  "/projects": "originals",
  "/about": "about",
  "/skills": "skills",
  "/experience": "journey",
  "/education": "journey",
  "/contact": "contact",
};

// The viewer only changes the order of the middle sections.
const order = {
  recruiter: ["journey", "originals", "top", "skills"],
  developer: ["originals", "skills", "top", "journey"],
  guest: ["about", "journey", "originals", "top", "skills"],
};

const nav = [["originals", "projects"], ["journey", "git log"], ["skills", "stack"], ["contact", "contact"]];

// Storage can be blocked; the site works without it.
const saved = {
  get(key) {
    try { return sessionStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { sessionStorage.setItem(key, value); } catch { /* nothing to do */ }
  },
};

function goTo(id, smooth = true) {
  const still = !window.matchMedia(MOVING).matches;
  document.getElementById(id)?.scrollIntoView({ behavior: smooth && !still ? "smooth" : "auto" });
}

// Tilts toward the pointer. Mouse only.
function Tilt({ className, children, ...rest }) {
  const still = useReducedMotion();
  const x = useSpring(0, { stiffness: 180, damping: 20 });
  const y = useSpring(0, { stiffness: 180, damping: 20 });
  const move = (e) => {
    if (still || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientY - box.top) / box.height - 0.5) * -12);
    y.set(((e.clientX - box.left) / box.width - 0.5) * 14);
  };
  const rest_ = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.button
      type="button"
      className={className}
      style={{ rotateX: x, rotateY: y, transformPerspective: 900 }}
      whileTap={{ scale: 0.98 }}
      onPointerMove={move}
      onPointerLeave={rest_}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

function Navbar({ viewer, onSwitch }) {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const scroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last.current) < 8) return;
      setHidden(now > last.current && now > 200);
      last.current = now;
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  return (
    <nav className={`nav${hidden ? " away" : ""}`} aria-label="Sections" onFocus={() => setHidden(false)}>
      <button type="button" className="home" onClick={() => window.scrollTo({ top: 0 })}>~/rajababu</button>
      {nav.map(([id, label]) => (
        <button type="button" key={id} onClick={() => goTo(id)}>{label}</button>
      ))}
      <ThemeToggle />
      <button type="button" className={`avatar small ${viewer}`} onClick={onSwitch} title="Switch branch">
        <span className="sr">Switch branch. Reading as {viewers.find((v) => v.id === viewer).name}</span>
        <span aria-hidden="true">{viewer === "guest" ? "main" : viewer.slice(0, 3)}</span>
      </button>
    </nav>
  );
}

// How far through each section this visitor has got.
function Continue({ ids }) {
  const [seen, setSeen] = useState({});

  useEffect(() => {
    const measure = () => {
      setSeen((old) => {
        const next = { ...old };
        ids.forEach((id) => {
          const box = document.getElementById(id)?.getBoundingClientRect();
          if (!box) return;
          const done = Math.min(Math.max((window.innerHeight - box.top) / box.height, 0), 1);
          next[id] = Math.max(next[id] || 0, done);
        });
        return next;
      });
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    return () => window.removeEventListener("scroll", measure);
  }, [ids]);

  const files = { about: "README.md", originals: "projects.tsx", journey: "history.log", skills: "package.json" };

  return (
    <section className="continue" aria-labelledby="continue-title">
      <Decode text="Open files" id="continue-title" />
      <ul className="files">
        {Object.entries(files).filter(([id]) => ids.includes(id)).map(([id, file]) => (
          <li key={id}>
            <button type="button" onClick={() => goTo(id)}>
              <strong>{file}</strong>
              <span>{Math.round((seen[id] || 0) * 100)}% read</span>
              <span className="progress" aria-hidden="true">
                <b style={{ transform: `scaleX(${seen[id] || 0})` }} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease }}
      >
        <Decode text="About me" id="about-title" />
        <p className="statement">
          I like software a busy person uses without thinking: a driver with no signal, a host with a full dining room.
        </p>
        <p>
          I studied software engineering at the University of Roehampton and started just before AI tools arrived, so I
          learned the fundamentals first and the new workflows soon after.
        </p>
      </motion.div>
      <dl>
        <div><dt>Based in</dt><dd>Greenwich, London</dd></div>
        <div><dt>Degree</dt><dd>BSc Software Engineering, Distinction</dd></div>
        <div><dt>Looking for</dt><dd>Software engineering, automation and full-stack roles</dd></div>
      </dl>
    </section>
  );
}

// On a wide screen the row is pinned and scrolling moves it sideways. On touch you swipe it.
function Originals({ onOpen }) {
  const root = useRef(null);
  const pinned = useRef(null);
  const strip = useRef(null);
  const [at, setAt] = useState(0);
  const still = useReducedMotion();

  // Swiped rows only: which card is in the middle, and moving to another one.
  const follow = () => {
    const row = strip.current;
    const middle = row.getBoundingClientRect().left + row.clientWidth / 2;
    const gaps = [...row.children].map((li) => {
      const box = li.getBoundingClientRect();
      return Math.abs(box.left + box.width / 2 - middle);
    });
    setAt(gaps.indexOf(Math.min(...gaps)));
  };
  const show = (i) => {
    const row = strip.current;
    const card = row.children[i];
    if (!card) return;
    row.scrollTo({ left: card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  };

  useGSAP(
    () => {
      gsap.matchMedia().add(`(min-width: 861px) and (min-height: 600px) and ${MOVING}`, () => {
        const row = root.current.querySelector(".strip");
        const distance = () => Math.max(row.scrollWidth - document.documentElement.clientWidth, 0);
        root.current.classList.add("is-pinned");
        const tween = gsap.to(row, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: pinned.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        // Tabbing to a card that is off to the side scrolls it into view.
        const focus = (e) => {
          const card = e.target.closest("li");
          if (!card || !distance() || !e.target.matches(":focus-visible")) return;
          const st = tween.scrollTrigger;
          const at = Math.min(Math.max(card.offsetLeft - row.firstElementChild.offsetLeft, 0), distance());
          window.scrollTo({ top: st.start + at });
        };
        row.addEventListener("focusin", focus);
        return () => {
          row.removeEventListener("focusin", focus);
          root.current?.classList.remove("is-pinned");
        };
      });
    },
    { scope: root },
  );

  return (
    <section className="originals" id="originals" ref={root} aria-labelledby="originals-title">
      <div className="pin" ref={pinned}>
        <Decode text="Projects" id="originals-title" />
        <ul className="strip" ref={strip} onScroll={follow}>
          {projects.map((project, i) => (
            <li key={project.id} className={i === at ? "is-current" : undefined}>
              <Tilt className="poster" onClick={() => onOpen(project)}>
                <motion.span className="art" layoutId={`poster-${project.id}`}>
                  <span className="bar" aria-hidden="true"><i /><i /><i /><span>~/{project.id}</span></span>
                  <img src={project.wide.src} alt="" loading="lazy" />
                </motion.span>
                <strong>{project.name}</strong>
                <span>{project.summary}</span>
              </Tilt>
            </li>
          ))}
        </ul>
        <div className="swipe">
          <button type="button" onClick={() => show(at - 1)} disabled={at === 0} aria-label="Previous project">&lt;</button>
          <div className="dots">
            {projects.map((project, i) => (
              <button
                key={project.id}
                type="button"
                aria-label={project.name}
                aria-current={i === at ? "true" : undefined}
                onClick={() => show(i)}
              />
            ))}
          </div>
          <button type="button" onClick={() => show(at + 1)} disabled={at === projects.length - 1} aria-label="Next project">&gt;</button>
        </div>
      </div>
    </section>
  );
}

function Top({ onOpen }) {
  return (
    <section className="top" id="top" aria-labelledby="top-title">
      <Decode text="Pinned repositories" id="top-title" />
      <ul>
        {projects.slice(0, 3).map((project) => (
          <li key={project.id}>
            <Tilt className="repo" onClick={() => onOpen(project)}>
              <strong>rajababu/{project.id}</strong>
              <span>{project.summary}</span>
              <span className="lang">{project.built}</span>
            </Tilt>
          </li>
        ))}
      </ul>
    </section>
  );
}

const filters = [["all", "--all"], ["work", "--work"], ["study", "--study"]];

function History() {
  const [filter, setFilter] = useState("all");
  const shown = commits.filter((c) => filter === "all" || c.kind === filter);
  const log = useRef(null);
  const { scrollYProgress } = useScroll({ target: log, offset: ["start 80%", "end 60%"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="journey" id="journey" aria-labelledby="journey-title">
      <Decode text="git log" id="journey-title" />
      <div className="tabs" role="group" aria-label="Filter history">
        {filters.map(([id, label]) => (
          <button type="button" key={id} aria-pressed={id === filter} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      <ol className="log" ref={log}>
        <motion.li className="trace" aria-hidden="true" style={{ scaleY: drawn }} />
        {shown.map((commit, i) => (
          <motion.li
            key={commit.title}
            className={commit.kind}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.6, ease }}
          >
            <p className="ref">{commit.kind} · {commit.when}</p>
            <h3>{commit.title}</h3>
            <p>{commit.where}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const usedIn = (skill) => projects.filter((p) => p.built.includes(skill)).map((p) => p.name).join(", ");

function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <Decode text="Stack" id="skills-title" />
      <p className="muted">Each value is where the projects above used it.</p>
      <div className="packages">
        {skills.map((group, g) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, rotateX: -35, y: 30 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (g % 2) * 0.1, duration: 0.8, ease }}
          >
            <Window file={`${group.group.toLowerCase().replaceAll(" ", "-")}.json`}>
              <h3>{group.group}</h3>
              <dl>
                {group.items.map((item) => (
                  <div key={item}>
                    <dt>"{item}":</dt>
                    <dd className={usedIn(item) ? "" : "yes"}>{usedIn(item) ? `"${usedIn(item)}"` : "true"}</dd>
                  </div>
                ))}
              </dl>
            </Window>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact({ onReplay }) {
  const [state, setState] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", "3a871d98-66b1-4341-9d50-f172cfd9f9c6");
    data.append("subject", "Message from your portfolio");
    setState("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  return (
    <footer className="contact" id="contact">
      <Decode text="Ready to merge?" />
      <p className="statement">Add me to your team. Tell me the role, or what you need built.</p>
      <div className="contact-grid">
        <div className="links">
          <a className="button" href={`mailto:${contact.email}`}>Email me</a>
          <a className="button plain" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="button plain" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <button type="button" className="button plain" onClick={onReplay}>Reboot the intro</button>
          <p className="muted">{contact.email}</p>
        </div>
        <form onSubmit={send}>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="wide">Message<textarea name="message" rows="4" required /></label>
          <button type="submit" className="button" disabled={state === "sending"}>
            {state === "sending" ? "Sending" : "Send message"}
          </button>
          <p role="status">
            {state === "sent" && "Your message was sent. I will reply by email."}
            {state === "failed" && `That did not send. Please email ${contact.email} instead.`}
          </p>
        </form>
      </div>
    </footer>
  );
}

export default function Site() {
  const { pathname } = useLocation();
  // A direct link to a section skips the titles.
  const [stage, setStage] = useState(() => (saved.get("viewer") || routes[pathname] ? "home" : "opening"));
  const [viewer, setViewer] = useState(() => (order[saved.get("viewer")] ? saved.get("viewer") : "guest"));
  const [project, setProject] = useState(null);
  const [reel, setReel] = useState(false);

  useSpotlight();

  const pick = (id) => {
    saved.set("viewer", id);
    setViewer(id);
    setStage("home");
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    // Fonts change line heights, which moves every trigger point.
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
      if (routes[pathname]) goTo(routes[pathname], false);
    });
  }, [pathname]);

  const sections = {
    about: <About key="about" />,
    originals: <Originals key="originals" onOpen={setProject} />,
    top: <Top key="top" onOpen={setProject} />,
    journey: <History key="journey" />,
    skills: <Skills key="skills" />,
  };

  return (
    <>
      <div id="page">
        <Navbar viewer={viewer} onSwitch={() => setStage("profiles")} />
        <ReadBar />
        <Hero ready={stage === "home"} onPlay={() => setReel(true)} onProjects={() => goTo("originals")} />
        <Ticker items={skills.flatMap((group) => group.items)} />
        {/* A new key per viewer rebuilds the sections, so the pinned row measures again. */}
        <main key={viewer}>
          <Continue ids={order[viewer]} />
          {order[viewer].map((id) => sections[id])}
        </main>
        <Contact onReplay={() => setStage("opening")} />
      </div>
      <AnimatePresence>
        {stage === "opening" && <Opening key="opening" onDone={() => setStage("profiles")} />}
        {stage === "profiles" && <Profiles key="profiles" onPick={pick} />}
        {reel && <Reel key="reel" slides={slides} onClose={() => setReel(false)} />}
        {project && <ProjectSheet key="project" project={project} onClose={() => setProject(null)} />}
      </AnimatePresence>
    </>
  );
}
