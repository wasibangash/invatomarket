import React, { useEffect, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";

export default function Review({ number, title, description, cornerImg }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const controls = useAnimation();

  // Animate count when in view
  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = parseInt(number);
      if (start === end) return;

      let duration = 1000; // 1 second
      let incrementTime = Math.floor(duration / end);
      let current = start;

      const timer = setInterval(() => {
        current += 1;
        setCount(current);
        if (current === end) clearInterval(timer);
      }, incrementTime);
    }
  }, [inView, number]);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      className="position-relative mx-auto my-3 p-3"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
    >
      {/* Number Section */}
      <motion.div
        className="position-relative"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-center number">
          {count}
          <style>
            {`
              .number {
                font-size: 8rem !important;
                font-weight: bold !important;
                color: #fff;
              }
            `}
          </style>
        </h1>

        {cornerImg && (
          <motion.img
            src={cornerImg}
            alt="Corner"
            className="position-absolute"
            style={{
              top: "-10px",
              right: "50px",
              height: "60px",
            }}
            initial={{ opacity: 0, rotate: -30 }}
            animate={inView ? { opacity: 1, rotate: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          />
        )}
      </motion.div>

      {/* Title and Description */}
      <motion.div
        className="review-body"
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <h5 className="review-title text-center mt-4 fw-bold">{title}</h5>
        <p className="review-text text-center mt-1">{description}</p>
      </motion.div>
    </motion.div>
  );
}