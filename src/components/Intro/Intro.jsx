import React, { useEffect, useRef, useState } from "react";
import markWhite from "../../assets/mark-white.png";
import prefersReducedMotion from "../../utils/reducedMotion";
import "./Intro.css";

const ARC = "IEEE Women in Engineering";
const MERIDIANS = [0, 30, 60, 90, 120, 150];
// latitude circles: [height on the axis (-1..1), radius (cos)]
const PARALLELS = [[-0.7, 0.714], [-0.35, 0.937], [0, 1], [0.35, 0.937], [0.7, 0.714]];
const LINE = "WIE AFFINITY GROUP";

// Opening sequence: the WIE logo builds itself, piece by piece, the way it is drawn:
// the arc "IEEE Women in Engineering" is written letter by letter, then "Wie",
// then "WIE AFFINITY GROUP / INSAT STUDENT BRANCH". Then the screen opens like an
// iris and the "Wie" flies up to land exactly on the logo in the navigation bar.
// a link like /#events should still land on that section once the intro has finished
const goToHash = () => {
  const id = window.location.hash.slice(1);
  const el = id && document.getElementById(id);
  if (el) el.scrollIntoView();
};

const Intro = ({ onDone }) => {
  const [phase, setPhase] = useState("play"); // play -> open -> gone
  const done = useRef(onDone);
  const markRef = useRef(null);
  done.current = onDone;

  // when the screen opens, send the logo to its home in the navbar
  useEffect(() => {
    if (phase !== "open") return;
    const mark = markRef.current;
    const target = document.querySelector(".nav__brand img");
    if (!mark || !target) return;
    // measure the image itself (the wrapper is a little taller than the letters)
    const img = mark.querySelector("img");
    const m = (img || mark).getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const dx = t.left + t.width / 2 - (m.left + m.width / 2);
    const dy = t.top + t.height / 2 - (m.top + m.height / 2);
    const s = t.height / m.height;
    mark.style.transform = `translate(${dx}px, ${dy}px) scale(${s})`;
  }, [phase]);

  useEffect(() => {
    const quick = prefersReducedMotion();
    document.body.classList.add("is-intro");
    const t1 = setTimeout(() => setPhase("open"), quick ? 300 : 3300);
    const t2 = setTimeout(() => {
      setPhase("gone");
      document.body.classList.remove("is-intro");
      goToHash();
      done.current && done.current();
    }, quick ? 700 : 4600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.classList.remove("is-intro");
    };
  }, []);

  const skip = () => {
    setPhase("gone");
    document.body.classList.remove("is-intro");
    goToHash();
    done.current && done.current();
  };

  if (phase === "gone") return null;

  return (
    <div className={`intro intro--${phase}`} role="presentation">
      {/* the dark curtain is a separate layer, so the logo can fly over the opening */}
      <span className="intro__curtain" aria-hidden="true">
        <span className="intro__glow" />
      </span>

      <div className="intro__stage" aria-hidden="true">
        {/* 3D: a wireframe globe turning behind the logo, it bursts open with the iris */}
        <div className="intro__globe">
          <div className="globe">
            {MERIDIANS.map((a) => (
              <span key={`m${a}`} className="globe__m" style={{ "--a": `${a}deg` }} />
            ))}
            {PARALLELS.map(([h, k]) => (
              <span key={`p${h}`} className="globe__p" style={{ "--h": h, "--k": k }} />
            ))}
            <span className="globe__dot globe__dot--1" />
            <span className="globe__dot globe__dot--2" />
            <span className="globe__dot globe__dot--3" />
          </div>
        </div>

        {/* the arc of the WIE logo: "IEEE Women in Engineering", written letter by letter */}
        <svg className="intro__arc" viewBox="0 0 300 300">
          <defs>
            <path id="wieArc" d="M34 214 A128 128 0 1 1 266 214" />
          </defs>
          <text>
            <textPath href="#wieArc" startOffset="50%" textAnchor="middle">
              {Array.from(ARC).map((ch, i) => (
                <tspan key={i} style={{ "--i": i }}>
                  {ch}
                </tspan>
              ))}
            </textPath>
          </text>
        </svg>

        <div className="intro__mark" ref={markRef}>
          <img src={markWhite} alt="" />
          <span className="intro__shine" style={{ WebkitMaskImage: `url(${markWhite})`, maskImage: `url(${markWhite})` }} />
        </div>
      </div>

      <p className="intro__line" aria-label={LINE}>
        {Array.from(LINE).map((ch, i) => (
          <span key={i} style={{ "--i": i }} aria-hidden="true">
            {ch === " " ? " " : ch}
          </span>
        ))}
      </p>
      <p className="intro__sub">INSAT STUDENT BRANCH</p>

      <button className="intro__skip" onClick={skip}>
        Skip intro
      </button>
    </div>
  );
};

export default Intro;
