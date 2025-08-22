import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function ProfileCard({ imageSrc, title, text }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="position-relative"
      style={{ width: "28rem" }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
    >
      {/* Image */}
      <motion.img
        src={imageSrc}
        alt="Profile"
        className="img-fluid rounded"
        style={{ height: "350px", width: "100%", objectFit: "cover" }}
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      />

      {/* Overlay Card */}
      <motion.div
        className="card shadow position-absolute start-50 translate-middle-x"
        whileHover={{ y: -10 }}
        style={{
          top: "85%",
          width: "80%",
          borderTop: "4px solid yellow",
          zIndex: 10,
        }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="card-body text-center">
          <h5 className="card-title mb-1">{title}</h5>
          <p className="card-text text-muted">{text}</p>
          <div className="d-flex justify-content-center gap-3 fs-5 text-warning">
            {[FaFacebook, FaTwitter, FaLinkedin].map((Icon, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.2, opacity: 0.8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Icon className="hover-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}