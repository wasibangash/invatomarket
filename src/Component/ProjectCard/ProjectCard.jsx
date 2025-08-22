// src/components/ProjectCard/ProjectCard.jsx
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import "./ProjectCard.css";

export default function ProjectCard({ bgImg, title, description, link }) {
  return (
    <div
      className="project-card position-relative overflow-hidden rounded"
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "250px",
        cursor: "pointer",
      }}
    >
      <div className="overlay text-white p-3 d-flex flex-column justify-content-end" style={{ backgroundColor: "rgba(0,0,0,0.5)", height: "100%" }}>
        <div className="project-content">
          <div className="text-warning fs-4">___</div>
          <p className="fw-light">{title}</p>
          <h3 className="fw-bold">{description}</h3>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-arrow"
          >
            <FaArrowRight  />
          </a>
        </div>
      </div>
    </div>
  );
}
