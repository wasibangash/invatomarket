import React, { useState } from "react";
import "./FrameSection.css";
import play from "../../assets/images/play-button.png"; 

export default function FrameSection({
  backgroundImage,
  heading,
  play,
  videoUrl,
}) {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <section
        className="d-flex align-items-center text-white"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          padding: "80px 0",
        }}
      >
        <div className="container text-center">
          <h1 className="mb-4">{heading}</h1>

          <div
            className="play-icon-wrapper"
            style={{ cursor: "pointer", display: "inline-block" }}
            onClick={() => setShowVideo(true)}
          >
            <img src={play} alt="Play Video" className="play-icon-img" />
          </div>
        </div>
      </section>

      {showVideo && (
        <div className="video-modal" onClick={() => setShowVideo(false)}>
          <div className="video-container" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn btn btn-danger" onClick={() => setShowVideo(false)}>
              ×
            </button>
            <iframe
              width="100%"
              height="100%"
              src={videoUrl}
              title="YouTube video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}
