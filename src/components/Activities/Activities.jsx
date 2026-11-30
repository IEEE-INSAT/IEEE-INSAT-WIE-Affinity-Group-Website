import React from "react";
import { photos } from "../../data/photos";
import Icon from "../Icon/Icon";
import "./Activities.css";

const ITEMS = [
  {
    title: "Hackathons",
    tag: "Build",
    img: photos.sheSolves.src,
    text: "SheSolves, our ML Hackathon and more: students from different universities team up to create, compete and grow their network.",
    size: "lg",
  },
  {
    title: "Workshops",
    tag: "Learn",
    img: photos.workshop.src,
    text: "Hands-on technical and soft-skills sessions, from leadership to chasing opportunities.",
  },
  {
    title: "Talks",
    tag: "Inspire",
    img: photos.speaker.src,
    text: "Role models share their real journeys so every member can picture their own.",
  },
  {
    title: "Visits & outreach",
    tag: "Give back",
    img: photos.toys.src,
    text: "Hospital and educational visits across Tunisia, helping kids discover engineering.",
  },
  {
    title: "Team buildings",
    tag: "Belong",
    img: photos.jump.src,
    text: "We meet every week, laugh a lot and look after each other.",
  },
];

const Activities = () => (
  <section id="activities" className="section activities" data-bg="light">
    <div className="container">
      <div className="activities__head">
        <div className="section-head">
          <h2 className="h2 reveal" style={{ "--d": "0.08s" }}>
            Where ideas turn into <em>real impact</em>
          </h2>
        </div>
        <p className="lead activities__intro reveal" style={{ "--d": "0.16s" }}>
          Every activity is a chance to learn something new, lead a project and lift others up.
        </p>
      </div>

      <div className="bento">
        {ITEMS.map((it, i) => (
          <article
            key={it.title}
            className={`bento__item mv ${it.size === "lg" ? "bento__item--lg" : ""} reveal`}
            data-tilt=""
            style={{ "--d": `${i * 0.08}s` }}
            tabIndex={0}
          >
            <img src={it.img} alt="" loading="lazy" />
            <div className="bento__shade" />
            <div className="bento__body">
              <span className="bento__tag">{it.tag}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
            <span className="bento__arrow" aria-hidden="true">
              <Icon name="arrowUpRight" size={18} />
            </span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Activities;
