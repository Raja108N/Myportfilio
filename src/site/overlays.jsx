import portrait from "@/assets/images/portrait-cutout.webp";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const ease = [0.16, 1, 0.3, 1];

// One layer can fade out while the next is already open, so the page unlocks only when the last one has gone.
let open = 0;
let opener = null;

// Every full-screen layer: moves focus in, closes on Esc, keeps the page behind from scrolling.
export function Layer({ label, onClose, className = "", children }) {
  const ref = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const page = document.getElementById("page");
    if (open === 0) opener = document.activeElement;
    open += 1;
    page?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    ref.current.focus();
    const node = ref.current;
    const key = (e) => {
      // Only the newest layer answers.
      const layers = document.querySelectorAll(".layer");
      if (e.key === "Escape" && layers[layers.length - 1] === node) close.current?.();
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      open -= 1;
      if (open > 0) return;
      page?.removeAttribute("inert");
      document.documentElement.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div
      className={`layer ${className}`}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

const boot = [
  "$ git clone rajababu/portfolio",
  "$ npm install",
  "$ npm run dev",
  "ready in Greenwich, London",
];

// A terminal boots, then the name, the portrait and a run button.
export function Opening({ onDone }) {
  const still = useReducedMotion();
  const [step, setStep] = useState(still ? 2 : 0);

  useEffect(() => {
    if (step > 1) return undefined;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 2600 : 2200);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <Layer label="Opening titles" onClose={onDone} className="opening">
      {step === 0 && (
        <div className="terminal">
          {boot.map((line, i) => (
            <motion.p
              key={line}
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ delay: i * 0.55, duration: 0.45, ease: "linear" }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      )}
      {step > 0 && (
        <div className="titles">
          {step === 2 && (
            <motion.img
              src={portrait}
              alt=""
              initial={still ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease }}
            />
          )}
          <h1 aria-label="Rajababu, software engineer">
            {[..."RAJABABU"].map((letter, i) => (
              <motion.span
                aria-hidden="true"
                key={i}
                initial={still ? false : { opacity: 0, rotateX: -100, y: 30 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.07, ease }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="tagline"
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {"<SoftwareEngineer />"}
          </motion.p>
          {step === 2 && (
            <button type="button" className="button" onClick={onDone}>
              <i className="play" aria-hidden="true" /> Run
            </button>
          )}
        </div>
      )}
      <button type="button" className="skip" onClick={onDone}>Skip intro</button>
    </Layer>
  );
}

export const viewers = [
  { id: "recruiter", name: "Recruiter", note: "git checkout recruiter" },
  { id: "developer", name: "Developer", note: "git checkout developer" },
  { id: "guest", name: "Just looking", note: "git checkout main" },
];

export function Profiles({ onPick }) {
  return (
    <Layer label="Choose who is reading" onClose={() => onPick("guest")} className="profiles">
      <h2>Who’s reading the code?</h2>
      <ul>
        {viewers.map((v, i) => (
          <motion.li
            key={v.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease }}
          >
            <button type="button" onClick={() => onPick(v.id)}>
              <span className={`avatar ${v.id}`} aria-hidden="true">{v.id === "recruiter" ? "{ }" : v.id === "developer" ? "</>" : ">_"}</span>
              <strong>{v.name}</strong>
              <span>{v.note}</span>
            </button>
          </motion.li>
        ))}
      </ul>
    </Layer>
  );
}

// A short run through the projects. Space pauses, arrows move, tap the left or right side.
export function Reel({ slides, onClose }) {
  const still = useReducedMotion();
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(Boolean(still));
  const go = useCallback((dir) => setAt((i) => Math.min(Math.max(i + dir, 0), slides.length - 1)), [slides.length]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === " " && e.target.tagName !== "BUTTON") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go]);

  const slide = slides[at];
  const next = () => (at === slides.length - 1 ? onClose() : go(1));

  return (
    <Layer label="Project demo" onClose={onClose} className="reel">
      <div className="ticks" aria-hidden="true">
        {slides.map((s, i) => (
          <span key={s.title}>
            {i < at && <b />}
            {i === at && (
              <b
                className="running"
                key={at}
                style={{ animationPlayState: paused ? "paused" : "running" }}
                onAnimationEnd={next}
              />
            )}
          </span>
        ))}
      </div>
      <p className="command" aria-hidden="true">$ npm run demo ({at + 1}/{slides.length})</p>
      <motion.img
        key={slide.title}
        className={slide.src === portrait ? "person" : ""}
        src={slide.src}
        alt={slide.alt}
        initial={{ opacity: 0, scale: still ? 1 : 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease }}
      />
      <button type="button" className="tap back" onClick={() => go(-1)} aria-label="Previous slide" />
      <button type="button" className="tap forward" onClick={next} aria-label="Next slide" />
      <div className="caption" aria-live="polite">
        <h2>{slide.title}</h2>
        <p>{slide.text}</p>
      </div>
      <div className="reel-controls">
        <button type="button" className="button plain" onClick={() => setPaused((p) => !p)}>
          {paused ? "Play" : "Pause"}
        </button>
        <button type="button" className="button plain" onClick={onClose}>Close</button>
      </div>
    </Layer>
  );
}

export function ProjectSheet({ project, onClose }) {
  const extra = project.tall || project.inset;
  return (
    <Layer label={project.name} onClose={onClose} className="sheet">
      <div className="shade" onClick={onClose} />
      <motion.article layoutId={`poster-${project.id}`} transition={{ duration: 0.5, ease }}>
        <img className="billboard" src={project.wide.src} alt={project.wide.alt} />
        <button type="button" className="close" onClick={onClose}>Close</button>
        <p className="readme" aria-hidden="true">{project.id}/README.md</p>
        <div className="sheet-body">
          <div>
            <h2>{project.name}</h2>
            <p className="statement">{project.summary}</p>
            {project.body.map((text) => <p key={text}>{text}</p>)}
            <p className="muted">Built with {project.built}.</p>
            {project.links.map((link) => (
              <a className="button" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
          {extra && <img className={project.tall ? "tall" : ""} src={extra.src} alt={extra.alt} />}
        </div>
      </motion.article>
    </Layer>
  );
}
