import React from "react";
import gaPhoto from "../../assets/hero-general-assembly.jpg";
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
  return (
    <section id="home" className="hero" data-bg="dark">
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

        {/* the 3D orb is drawn over this spot at the top of the page (components/Orb), then flies to the corner */}
        <div className="hero__3d" id="orb-slot" aria-hidden="true" />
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
