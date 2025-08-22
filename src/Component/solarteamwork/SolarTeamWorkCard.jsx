import React from "react";
import "./SolarTeamWorkCard.css";

export default function SolarTeamWorkCard({ icon, label, number, title, paragraph }) {
  return (
    <div className="card p-4 shadow-sm solar-team-card h-100">
      <div className="icon mb-3">
        <img src={icon} alt="icon" width={50} height={50} />
      </div>
      <div className="text-uppercase small text-white mt-2">{label}</div>
      <h2 className="fw-bold text-warning">{number}</h2>
      <h5 className="fw-bold mt-3">{title}</h5>
      <div className="team-line my-2"></div>
      <p className="mt-3">{paragraph}</p>
    </div>
  );
}