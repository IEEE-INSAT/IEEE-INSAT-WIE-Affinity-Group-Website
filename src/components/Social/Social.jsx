import React from "react";

export const SOCIALS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/IEEE.WIE.INSAT/",
    path: "M14 8h3V4h-3c-2.76 0-5 2.24-5 5v2H6v4h3v9h4v-9h3.2l.8-4h-4V9c0-.55.45-1 1-1z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/ieee_wie_insat/",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/ieee-wie-affinity-group-insat-student-branch/",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z",
  },
];

const Social = ({ className = "" }) => (
  <ul className={`social ${className}`}>
    {SOCIALS.map((s) => (
      <li key={s.name}>
        <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path fill="currentColor" d={s.path} />
          </svg>
        </a>
      </li>
    ))}
  </ul>
);

export default Social;
