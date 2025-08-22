import React from "react";
import { motion } from "framer-motion";
import "./Card.css";

export default function Card({ mainImg, title, description, cornerImg, line }) {
  return (
    <motion.div
      className="card position-relative mx-auto my-3"
      style={{ maxWidth: "400px" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
    >
      <div className="position-relative">
        <motion.img
          src={mainImg}
          className="card-img-top img-fluid"
          alt="Main"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />

        {cornerImg && (
          <motion.img
            src={cornerImg}
            alt="Corner"
            className="position-absolute corner-img"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        )}
      </div>

      <div className="card-body">
        <motion.h5
          className="card-title mt-4 fw-bold"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h5>

        {line && (
          <motion.hr
            className="text-warning my-2"
            style={{ width: "30px", borderTop: "3px solid #FFC107" }}
            initial={{ width: 0 }}
            whileInView={{ width: "30px" }}
            transition={{ duration: 0.5 }}
          />
        )}

        <motion.p
          className="card-text mt-1"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
}