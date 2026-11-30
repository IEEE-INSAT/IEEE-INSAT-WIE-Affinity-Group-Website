import React from "react";

// The small gear that dots the "i" in the WIE logo.
const Gear = ({ className = "", style }) => (
  <svg className={`gear ${className}`} viewBox="0 0 24 24" aria-hidden="true" style={style}>
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M10.6 1.5h2.8l.5 2.6a8.3 8.3 0 0 1 2.2.9l2.2-1.5 2 2-1.5 2.2c.4.7.7 1.4.9 2.2l2.6.5v2.8l-2.6.5a8.3 8.3 0 0 1-.9 2.2l1.5 2.2-2 2-2.2-1.5c-.7.4-1.4.7-2.2.9l-.5 2.6h-2.8l-.5-2.6a8.3 8.3 0 0 1-2.2-.9l-2.2 1.5-2-2 1.5-2.2a8.3 8.3 0 0 1-.9-2.2l-2.6-.5v-2.8l2.6-.5c.2-.8.5-1.5.9-2.2L3.7 5.5l2-2 2.2 1.5c.7-.4 1.4-.7 2.2-.9zM12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"
    />
  </svg>
);

export default Gear;
