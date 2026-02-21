import { useState } from "react";

function Collapse({ title, content }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`collapse ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="collapse__header"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="collapse__title">{title}</span>
        <span className="collapse__icon" aria-hidden="true" />
      </button>

      <div className={`collapse__body ${open ? "open" : ""}`}>
        {Array.isArray(content) ? (
          <ul>
            {content.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </div>
  );
}

export default Collapse;
