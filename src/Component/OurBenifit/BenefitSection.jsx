import React from "react";
import { motion } from "framer-motion";
import { FiSettings } from "react-icons/fi";

export default function BenefitSection() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="our-benefits py-5">
      <div className="container">
        <div className="row justify-content-center">
          <motion.div
            className="col-12 text-center text-md-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            <motion.div
              className="text-warning fw-bold fs-3 mb-2"
              variants={fadeUp}
              transition={{ duration: 0.4 }}
            >
              ___
            </motion.div>

            <motion.h5
              className="fw-light mb-2"
              variants={fadeUp}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              OUR BENEFITS
            </motion.h5>

            <motion.h2
              className="fw-bold mb-3"
              variants={fadeUp}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              Why Choose Solar Panel <br /> Solution?
            </motion.h2>

            <motion.p
              className="mb-4"
              variants={fadeUp}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              Solar energy is a clean, renewable source of power that can help <br />
              reduce your carbon footprint and save on energy costs.
            </motion.p>

            {[1, 2, 3].map((_, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.2 }}
              >
                <p className="fw-bold d-flex align-items-center justify-content-center justify-content-md-start">
                  <FiSettings className="text-warning me-2" />
                  Suspendisse suscipit sagittis leo.
                </p>
                <hr className="w-25 mx-auto mx-md-0" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}