import React from "react";
import { motion } from "framer-motion";
import elogicalimg from "../../assets/images/city-building-people.jpg";
import elogicalicon1 from "../../assets/images/elogical-icon1.png";
import elogicalicon2 from "../../assets/images/elogical-icon2.png";

export default function ElogicalSection() {
  return (
    <section className="pb-5 elogical-section">
      <div className="container py-5">
        <div className="row align-items-center">
          {/* Text & Icons Section */}
          <motion.div
            className="col-12 col-lg-6 mb-4 mb-lg-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="mt-3">
              <motion.div
                className="text-warning mb-4 fw-bold"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                ___
              </motion.div>
              <motion.h1
                className="fw-light mb-4 fs-5 text-uppercase"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                Elogical Way
              </motion.h1>
              <motion.h2
                className="fw-bold mb-4 fs-1"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Reshaping Energy for the Future
              </motion.h2>
              <motion.p
                className="mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus
                leo.
              </motion.p>
            </div>

            <div className="row">
              {[elogicalicon1, elogicalicon2].map((icon, index) => (
                <motion.div
                  key={index}
                  className="col-12 col-md-6 mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
                >
                  <div className="d-flex align-items-start gap-3">
                    <img className="w-25" src={icon} alt={`Energy Icon ${index + 1}`} />
                    <div>
                      <h5 className="mb-2">
                        {index === 0
                          ? "Reduce Your Daily Energy Use"
                          : "The Most Used Energy Systems"}
                      </h5>
                      <p className="mb-0">
                        {index === 0
                          ? "Implement energy-saving practices in your daily routine."
                          : "Utilize smart technology to monitor and manage energy use."}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="col-12 col-lg-6 text-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              className="img-fluid mt-4 mt-lg-0 rounded shadow"
              src={elogicalimg}
              alt="Elogical Building"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}