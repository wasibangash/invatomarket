import React from "react";
import { motion } from "framer-motion";
import Button from "../Button/Button";
import "./HeroSection.css"; // Assuming you have a CSS file for styles

export default function HeroSection({
  className,
  backgroundImage,
  heading,
  subheading,
  paragraph,
  buttonText,
  onButtonClick,
  outlinedText,
  showButton = true,
  showParagraph = true,
}) {
  // Animation variants for top fade-in
  const fadeTop = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0 },
  };

  // Animation variants for bottom text (angled text)
  const fadeBottom = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      className={`hero ${className || ""}`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: "100px 0",
        height: "100vh",
        color: "white",
      }}
    >
      <div className="container">
        <div className="row">
          <motion.div
            className="col-12 mt-4"
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren: 0.2 }}
            viewport={{ once: true }}
          >
            {heading && (
              <motion.h1
                className="fs-5 my-4 fw-normal"
                variants={fadeTop}
                transition={{ duration: 0.6 }}
              >
                {heading}
              </motion.h1>
            )}

            {subheading && (
              <motion.p
                className="my-4 title-hero"
                variants={fadeTop}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {subheading.split("\n").map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    <br />
                  </React.Fragment>
                ))}
              </motion.p>
            )}

            {showParagraph && paragraph && (
              <motion.p
                className="mb-4"
                variants={fadeTop}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {paragraph}
              </motion.p>
            )}

            {showButton && (
              <motion.div
                variants={fadeTop}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Button text={buttonText} onClick={onButtonClick} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {outlinedText && (
        <motion.div
          className="angled-text-section"
          initial="hidden"
          whileInView="visible"
          variants={fadeBottom}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h1 className="outlined-text">{outlinedText}</h1>
        </motion.div>
      )}
    </section>
  );
}