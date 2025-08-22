import React from "react";
import { motion } from "framer-motion";
import introimg from "../../assets/images/electrician-installing-solar-panels.jpg";
import { FiSettings, FiPhoneCall } from "react-icons/fi";
import Button from "../Button/Button";

export default function IntroSection() {
  return (
    <section className="container intro-secttion my-5 py-5">
      <div className="row">
        {/* Left: Image + Experience Badge */}
        <motion.div
          className="col-md-6 position-relative"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.img
            src={introimg}
            alt="Solar Energy"
            className="img-fluid rounded"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="experience position-absolute bottom-0 start-1 bg-warning text-white text-center p-3 w-25 h-25 mx-auto fw-bold fs-4"
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            12<sup>+</sup>
            <div className="fw-light">years of experience</div>
          </motion.div>
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          className="col-md-6"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="text-warning fw-bold fs-3 ms-3"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.4 }}
          >
            ___
          </motion.div>
          <h1 className="fw-light fs-5 m-3">OUR INTRODUCTION</h1>
          <h2 className="fw-bold fs-1 m-3">
            Energy Source for a Better Life
          </h2>
          <p className="m-3">
            Solar energy is a clean, renewable source of power that can help
            reduce your carbon footprint and save on energy costs. With
            advancements in solar technology, it's more accessible than ever.
          </p>
          <hr className="m-3" />

          <div>
            {[1, 2, 3].map((_, i) => (
              <motion.p
                className="m-3 fw-bold"
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              >
                <FiSettings className="text-warning" />
                &nbsp; Suspendisse suscipit sagittis leo.
              </motion.p>
            ))}
          </div>

          <hr className="m-3" />

          <div className="d-flex align-items-center">
            {/* Learn More Button */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                text="Learn More"
                onClick={() => alert("Learn More clicked!")}
              />
            </motion.div>

            {/* Phone Section */}
            <motion.div
              className="d-flex align-items-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {/* Circle Icon */}
              <div
                className="rounded-circle bg-light d-flex justify-content-center align-items-center"
                style={{ width: "50px", height: "50px" }}
              >
                <FiPhoneCall className="text-warning fs-4" />
              </div>

              {/* Text and Number */}
              <div className="ms-3">
                <div className="text-muted fw-medium">Have any question?</div>
                <h5 className="m-0">+(123)456-789</h5>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}