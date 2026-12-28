import portrait from "@/assets/images/portrait-cutout.webp";
import halo from "@/assets/images/portrait-glow.webp";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Window from "./Window";

const ease = [0.16, 1, 0.3, 1];

const source = [
  ["const ", "developer", " = {"],
  ["  name: ", '"Rajababu"', ","],
  ["  role: ", '"Full-stack"', ","],
  ["  backend: ", '["Django", ...]', ","],
  ["  frontend: ", '["React", ...]', ","],
  ["  database: ", '["Postgres", ...]', ","],
  ["  basedIn: ", '"London"', ","],
  ["  openToWork: ", "true", ","],
  ["", "", "};"],
];

// The photo stands on a moving grid, lit from two sides. Layers shift by different amounts with the
// pointer for depth; the photo itself only ever slides, so the face is never bent.
export default function Hero({ ready, onPlay, onProjects }) {
  const still = useReducedMotion();
  const ref = useRef(null);
  const px = useSpring(0, { stiffness: 60, damping: 18 });
  const py = useSpring(0, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const nearX = useTransform(px, (v) => v * 18);
  const nearY = useTransform(py, (v) => v * 10);
  const farX = useTransform(px, (v) => v * -34);
  const farY = useTransform(py, (v) => v * -22);
  const frontX = useTransform(px, (v) => v * 46);
  const turnY = useTransform(px, (v) => v * 14);
  const turnX = useTransform(py, (v) => v * -10);
  const sink = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 110]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -140]);

  const move = (e) => {
    if (still || e.pointerType !== "mouse") return;
    px.set(e.clientX / window.innerWidth - 0.5);
    py.set(e.clientY / window.innerHeight - 0.5);
  };

  // Nothing starts until the opening titles have gone, so the entrance is actually seen.
  const show = ready || still;
  const enter = (delay, from) => ({
    initial: still ? false : { opacity: 0, ...from },
    animate: show ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined,
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <header className="hero" ref={ref} onPointerMove={move}>
      <div className="stage">
        <motion.div className="glow" aria-hidden="true" style={{ x: farX, y: farY }} />
        <div className="floor" aria-hidden="true"><i /></div>

        <motion.div className="behind" aria-hidden="true" style={{ x: farX, y: lift }}>
          <motion.div style={{ rotateY: turnY, rotateX: turnX, transformPerspective: 900 }} {...enter(0.3, { x: -60 })}>
            <Window file="developer.ts">
              <pre>
                {source.map(([key, value, end], i) => (
                  <motion.span
                    key={i}
                    initial={still ? false : { clipPath: "inset(0 100% 0 0)" }}
                    animate={show ? { clipPath: "inset(0 0% 0 0)" } : undefined}
                    transition={{ delay: 0.9 + i * 0.35, duration: 0.35, ease: "linear" }}
                  >
                    <b>{key}</b><em>{value}</em>{end}
                    {i === source.length - 1 && <u className="caret" />}
                  </motion.span>
                ))}
              </pre>
            </Window>
          </motion.div>
        </motion.div>

        <motion.div className="figure" style={{ x: nearX, y: sink }}>
          <motion.div style={{ y: nearY }}>
            <motion.img
              className="halo"
              src={halo}
              alt=""
              initial={still ? false : { opacity: 0 }}
              animate={show ? { opacity: 1 } : undefined}
              transition={{ duration: 1.6, delay: 0.9, ease }}
            />
            <motion.div
              className="render"
              initial={still ? false : { clipPath: "inset(100% -12% 0% -12%)" }}
              animate={show ? { clipPath: "inset(-8% -12% 0% -12%)" } : undefined}
              transition={{ duration: 1.4, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
            >
              <img src={portrait} width="1100" height="1961" alt="Rajababu Kushwaha in a charcoal jacket" />
            </motion.div>
          </motion.div>
          {show && !still && <span className="scan" aria-hidden="true" />}
        </motion.div>

        <motion.div className="front" aria-hidden="true" style={{ x: frontX }}>
          <motion.div {...enter(2.2, { y: 40, scale: 0.94 })}>
            <p><b>$</b> git push origin main</p>
            <p><em>✓</em> ready to ship</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-copy">
        <h1 aria-label="Rajababu Kushwaha">
          {["Rajababu", "Kushwaha"].map((word, w) => (
            <span className="word" key={word} aria-hidden="true">
              {[...word].map((letter, i) => (
                <motion.span
                  key={i}
                  initial={still ? false : { opacity: 0, y: "0.6em", rotateX: -90 }}
                  animate={show ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
                  transition={{ duration: 0.7, delay: 0.2 + w * 0.2 + i * 0.045, ease }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>
        <motion.p className="statement" {...enter(0.8, { y: 24 })}>
          Hi, I&rsquo;m Rajababu, a full-stack developer in Greenwich, London. I turn ideas into clean, reliable web
          apps, from the database to the last button.
        </motion.p>
        <motion.p {...enter(0.9, { y: 24 })}>
          I work with Python, Django and FastAPI on the back end, React, Next.js and TypeScript on the front end, and
          PostgreSQL, Docker and AWS to store and run it all. Open to software engineering, automation and full-stack
          roles.
        </motion.p>
        <motion.div className="actions" {...enter(1, { y: 24 })}>
          <button type="button" className="button" onClick={onPlay}>
            <i className="play" aria-hidden="true" /> Run demo
          </button>
          <button type="button" className="button plain" onClick={onProjects}>See the projects</button>
        </motion.div>
      </div>
    </header>
  );
}
