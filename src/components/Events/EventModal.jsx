import React, { useEffect } from "react";
import markWhite from "../../assets/mark-white.png";
import Icon from "../Icon/Icon";
import { formatRange } from "../../utils/events";
import "./EventModal.css";

export const Cover = ({ ev }) =>
  ev.image ? (
    <img src={ev.image} alt="" draggable="false" loading="lazy" />
  ) : (
    <span className="ev-cover-art" aria-hidden="true">
      <img src={markWhite} alt="" draggable="false" />
    </span>
  );

/* ---------- full details, in a modal ---------- */
const EventModal = ({ ev, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const meta = [
    ["Date", formatRange(ev)],
    ev.start && ["Time", `${ev.start}${ev.end ? ` – ${ev.end}` : ""}`],
    ev.location && ["Place", ev.location],
    ev.seats && ["Participants", `${ev.seats}`],
    ev.supervisor && ["Led by", ev.supervisor, ev.supervisorTitle],
  ].filter(Boolean);

  return (
    <div className="ev-modal" role="dialog" aria-modal="true" aria-label={ev.title} onClick={onClose}>
      <article className="ev-modal__card" onClick={(e) => e.stopPropagation()}>
        <div className="ev-modal__cover">
          <Cover ev={ev} />
          <button className="ev-modal__close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="ev-modal__body">
          <span className={`ev-cat ev-cat--${ev.category.toLowerCase().replace(/[^a-z]/g, "")}`}>{ev.category}</span>
          <h3>{ev.title}</h3>
          <p className="ev-modal__desc">{ev.description}</p>

          {ev.topics && (
            <ul className="ev-modal__topics">
              {ev.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}

          <dl className="ev-modal__meta">
            {meta.map(([k, v, sub]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  {v}
                  {sub && <small>{sub}</small>}
                </dd>
              </div>
            ))}
          </dl>

          {ev.link && (
            <div className="ev-modal__actions">
              <a className="btn btn--primary" href={ev.link} target="_blank" rel="noopener noreferrer">
                See it on IEEE vTools <Icon name="arrowUpRight" size={17} />
              </a>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

export default EventModal;
