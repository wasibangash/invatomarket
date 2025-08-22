import React from "react";
import "./CustomerCard.css";

export default function CustomerCard({ paragraph, icon, title, text }) {
  return (
    <div className="card p-5 position-relative shadow-sm customer-card" style={{ maxWidth: "500px" }}>
      {/* Quote icon */}
      <div className="quote-icon">“</div>

      {/* Paragraph */}
      <p className="mb-4">{paragraph}</p>

      {/* Icon + text */}
      <div className="d-flex align-items-center">
        <img src={icon} alt="Icon" className="me-3 rounded-circle" width={50} height={50} />
        <div>
          <h6 className="mb-0 fw-bold">{title}</h6>
          <small className="text-muted">{text}</small>
        </div>
      </div>
    </div>
  );
}