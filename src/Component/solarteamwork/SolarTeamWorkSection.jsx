import React from "react";
import { motion } from "framer-motion";
import SolarTeamWorkCard from "./SolarTeamWorkCard";
import icon1 from "../../assets/images/solarteamicon1.jpg";
import icon2 from "../../assets/images/solarteamicon2.jpg";
import icon3 from "../../assets/images/solarteamicon3.jpg";
import icon4 from "../../assets/images/solarteamicon4.jpg";
import "./SolarTeamWorkCard.css";

export default function SolarTeamWorkSection() {
  const data = [
    {
      icon: icon1,
      label: "STEP",
      number: "01.",
      title: "Meet Consultant",
      paragraph: "Installed solar systems across residential and commercial properties.",
    },
    {
      icon: icon2,
      label: "STEP",
      number: "02.",
      title: "Generate Power",
      paragraph: "Our team has certified engineers and technical staff.",
    },
    {
      icon: icon3,
      label: "STEP",
      number: "03.",
      title: "Save the Energy",
      paragraph: "We ensure maximum ROI and lower energy bills for clients.",
    },
    {
      icon: icon4,
      label: "STEP",
      number: "04.",
      title: "Use the Power",
      paragraph: "Enjoy reliable solar power for your needs.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5 },
    }),
  };

  return (
    <>
      {/* Heading */}
      <section className="mt-5">
        <motion.div
          className="solarteamworkhead mt-5"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="fw-bold text-white">How Our Solar Team Works</h3>
        </motion.div>
      </section>

      {/* SVG Shape Animation */}
      <motion.div
        className="text-center element-shape"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 700 30"
          preserveAspectRatio="none"
          width="100%"
          height="60"
        >
          <rect width="100%" height="10" fill="#F6A235" />
          <polygon points="335,10 365,10 350,25" fill="#F6A235" />
        </svg>
      </motion.div>

      {/* Cards Section */}
      <section className="py-5 solar-team-work-section">
        <div className="container imgsolar mt-4">
          <div className="row">
            {data.map((item, index) => (
              <motion.div
                className="col-lg-3 col-md-6 col-sm-12 mb-4"
                key={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
              >
                <SolarTeamWorkCard
                  icon={item.icon}
                  label={item.label}
                  number={item.number}
                  title={item.title}
                  paragraph={item.paragraph}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}