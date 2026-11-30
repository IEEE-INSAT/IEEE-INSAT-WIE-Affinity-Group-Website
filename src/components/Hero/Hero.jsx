import React, { useEffect, useRef } from "react";
import { photos } from "../../data/photos";
import gaPhoto from "../../assets/hero-general-assembly.jpg";
import Icon from "../Icon/Icon";
import Gear from "../Gear/Gear";
import prefersReducedMotion from "../../utils/reducedMotion";
import "./Hero.css";

const WORDS = ["Workshops", "Hackathons", "Talks", "Visits", "Team buildings", "Outreach"];

const Hero = () => {
  const ref = useRef(null);

  // soft parallax on the photo stack
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return undefined;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const loop = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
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
    <section id="home" className="hero" ref={ref} data-bg="dark">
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

        <div className="hero__visual hero__in" style={{ "--d": "0.3s" }}>
          <figure className="hero__photo hero__photo--main mv">
            <img src={photos.yesWeCan.src} alt="WIE INSAT members holding a Yes WIE can banner" />
          </figure>
          <figure className="hero__photo hero__photo--a mv">
            <img src={photos.sheSolves.src} alt="Participants at the SheSolves hackathon" />
          </figure>
          <figure className="hero__photo hero__photo--b mv">
            <img src={photos.jump.src} alt="Members jumping with joy" />
          </figure>

          <span className="hero__badge">
            Yes WIE can!
          </span>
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
