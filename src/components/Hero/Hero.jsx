import React, { useEffect, useRef } from "react";
import gaPhoto from "../../assets/hero-general-assembly.jpg";
import markWhite from "../../assets/mark-white.png";
import prefersReducedMotion from "../../utils/reducedMotion";
import Icon from "../Icon/Icon";
import Gear from "../Gear/Gear";
import "./Hero.css";

const WORDS = ["Workshops", "Hackathons", "Talks", "Visits", "Team buildings", "Outreach"];

// floating particles: [left %, size px, duration s, delay s]
const DUST = [
  [4, 3, 14, 0], [11, 5, 18, -6], [19, 2, 12, -3], [27, 4, 20, -11], [34, 3, 15, -8],
  [42, 6, 22, -2], [50, 2, 13, -9], [57, 4, 17, -4], [64, 3, 19, -13], [71, 5, 16, -1],
  [78, 2, 14, -7], [85, 4, 21, -10], [92, 3, 18, -5], [97, 5, 15, -12],
];

const Hero = () => {
  const ref = useRef(null);

  // the 3D orb follows the mouse
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return undefined;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" className="hero" data-bg="dark" ref={ref}>
      {/* background: the board at the General Assembly, veiled, + aurora + grain */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__photo-bg">
          <img src={gaPhoto} alt="" />
        </div>
        <span className="hero__veil" />
        <span className="hero__aurora hero__aurora--1" />
        <span className="hero__aurora hero__aurora--2" />
        <span className="hero__aurora hero__aurora--3" />
        <span className="hero__grid-lines" />
        <span className="hero__grain" />
        {DUST.map(([l, sz, dur, del], i) => (
          <span
            key={i}
            className="hero__dust"
            style={{ left: `${l}%`, width: sz, height: sz, animationDuration: `${dur}s`, animationDelay: `${del}s` }}
          />
        ))}
      </div>

      <div className="hero__inner">
        <div className="hero__copy">
          <span className="hero__kicker hero__in" style={{ "--d": "0.05s" }}>
            IEEE Women in Engineering · INSAT Student Branch
          </span>
          <h1 className="hero__title hero__in" style={{ "--d": "0.15s" }}>
            Empower with purpose.
            <br />
            <span>Build with passion.</span>
          </h1>
          <p className="hero__lead hero__in" style={{ "--d": "0.32s" }}>
            We are the WIE Affinity Group of INSAT: a community of students creating workshops,
            hackathons and real opportunities for women in engineering, and for everyone who
            believes in them.
          </p>
          <div className="hero__ctas hero__in" style={{ "--d": "0.44s" }}>
            <a href="#events" className="btn btn--primary">
              Explore our events <Icon name="arrow" size={18} />
            </a>
            <a href="#team" className="btn btn--glass">
              Meet the board
            </a>
          </div>
        </div>

        {/* 3D: a gyroscope of glowing rings around the Wie mark */}
        <div className="hero__3d hero__in" style={{ "--d": "0.35s" }} aria-hidden="true">
          <div className="orb">
            <span className="orb__halo" />
            <span className="orb__ring orb__ring--1"><i /></span>
            <span className="orb__ring orb__ring--2"><i /></span>
            <span className="orb__ring orb__ring--3"><i /></span>
            <span className="orb__ring orb__ring--4"><i /></span>
            <span className="orb__core">
              <img src={markWhite} alt="" />
            </span>
          </div>
        </div>
      </div>

      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => (
            <span key={i}>
              {w}
              <Gear />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
