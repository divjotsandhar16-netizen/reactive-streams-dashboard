import React from "react";

/**
 * Lightweight presentational card used in operators list.
 * Props: icon (element), name (string), description (string), code (string), output (string)
 */
export default function OperatorCard({ icon, name, description, code, output }) {
  return (
    <div className="operator" role="article" aria-label={name}>
      <div className="icon">{icon || name.charAt(0)}</div>
      <div className="body">
        <h4>{name}</h4>
        <p>{description}</p>

        {code && <pre className="code-block">{code}</pre>}
        {typeof output !== "undefined" && <div className="output">Output: {output}</div>}
      </div>
    </div>
  );
}
