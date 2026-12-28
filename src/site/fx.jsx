import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const glyphs = "<>/{}[]=+*#$_01";

// A heading that compiles into place the first time it is seen.
export function Decode({ as: Tag = "h2", text, id }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const still = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!seen || still) return undefined;
    let tick = 0;
    const timer = setInterval(() => {
      tick += 1;
      const done = Math.floor(tick / 2);
      setShown(
        [...text]
          .map((c, i) => (i < done || c === " " ? c : glyphs[Math.floor(Math.random() * glyphs.length)]))
          .join(""),
      );
      if (done >= text.length) clearInterval(timer);
    }, 35);
    return () => clearInterval(timer);
  }, [seen, still, text]);

  return (
    <Tag ref={ref} id={id} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </Tag>
  );
}

// The stack, scrolling past like a ticker. Pauses under the pointer.
export function Ticker({ items }) {
  return (
    <div className="ticker" aria-hidden="true">
      <div>
        {[0, 1].map((half) => (
          <ul key={half}>
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

// A thin bar across the top that fills as you read.
export function ReadBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.div className="read-bar" aria-hidden="true" style={{ scaleX }} />;
}

// Lights up the card under the mouse.
export function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      const card = e.target.closest?.(".repo, .packages .window, .files button, .about dl");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
}
