import React from "react";
import { photos } from "../../data/photos";
import Gear from "../Gear/Gear";
import "./About.css";

const VALUES = [
  {
    title: "Our objective",
    text: "Make it easier for women to join technical fields, and bring IEEE members together to innovate for the benefit of humanity.",
  },
  {
    title: "Our mission",
    text: "Encourage women engineers to take the lead, organise conferences and grow the WIE network across Tunisia and beyond.",
  },
  {
    title: "Our vision",
    text: "A community built on collaboration and enthusiasm, where exploring and taking risks feels exciting, never lonely.",
  },
];

const About = () => (
  <section id="about" className="section about" data-bg="light">
    <div className="container about__grid">
      <div className="about__text">
        <h2 className="h2 reveal" style={{ "--d": "0.08s" }}>
          A community that makes engineering <em>feel like home</em>
        </h2>
        <p className="lead reveal" style={{ "--d": "0.16s" }}>
          IEEE Women in Engineering is the largest international professional organisation
          dedicated to promoting women engineers and scientists, and to inspiring girls to follow
          their interests into engineering.
        </p>
        <p className="about__p reveal" style={{ "--d": "0.22s" }}>
          At INSAT, our affinity group helps students build the skills that matter beyond
          the classroom, through professional trainings, yearly competitions and real teamwork,
          inside the IEEE family.
        </p>

        <ul className="about__points reveal" style={{ "--d": "0.28s" }}>
          <li>Open to every INSAT student</li>
          <li>Part of the global IEEE WIE network</li>
          <li>Events all year long</li>
        </ul>
      </div>

      <div className="about__collage reveal" style={{ "--d": "0.12s" }}>
        <span className="about__img about__img--1 mv">
          <img src={photos.family.src} alt="The WIE INSAT family gathered together" loading="lazy" />
        </span>
        <span className="about__img about__img--2 mv">
          <img src={photos.talk.src} alt="A talk organised by WIE INSAT" loading="lazy" />
        </span>
        <div className="about__quote">
          <p>“Yes WIE can!” is more than a slogan, it's how we work.</p>
        </div>
      </div>
    </div>

    <div className="container about__values">
      {VALUES.map((v, i) => (
        <article className="value spot reveal" data-tilt="" key={v.title} style={{ "--d": `${i * 0.1}s` }}>
          <div className="value__top">
            <span className="value__num">0{i + 1}</span>
            <Gear className="value__gear" />
          </div>
          <h3>{v.title}</h3>
          <p>{v.text}</p>
        </article>
      ))}
    </div>
  </section>
);

export default About;
