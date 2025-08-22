import React from "react";
import "./Home.css";
import { FiPhoneCall, FiSettings } from "react-icons/fi";
import Button from "../../Component/Button/Button.jsx";
import hero from "../../assets/images/hero.jpg";
import HeroSection from "../../Component/Hero/HeroSection.jsx";

import logoipsum from "../../assets/images/logoipsum.png";
import TeamSection from "../../Component/TeamSection/TeamSection.jsx";
import ProjectSection from "../../Component/ProjectCard/ProjectSection.jsx";
import ServiceSection from "../../Component/OurServices/ServiceSection.jsx";
import ReviewSection from "../../Component/Review/ReviewSection.jsx";
import IntroSection from "../../Component/IntroSection/IntroSection.jsx";
import ElogicalSection from "../../Component/ElogicalWay/ElogicalSection.jsx";
import BenefitSection from "../../Component/OurBenifit/BenefitSection.jsx";
import { useNavigate } from "react-router-dom";

export default function Home() {
   const navigate = useNavigate();

  const handleStart = () => {
    // Navigate to another page, for example:
    navigate("/contact");
    
    // Or show a popup, log something, etc.
    console.log("Button clicked: user wants to get started");
  };
  return (
    <>
      <HeroSection
       className={"text-align-start"}

        backgroundImage={hero}
        heading="SOLAR PANEL INSTALLATION SOLUTION"
        subheading={`Powering Homes\nWith Solar Panels`}
        buttonText="Discover More"
        onButtonClick={handleStart}
        outlinedText="ENERGY"
        showButton={true}
        showParagraph={true}
      />
      <IntroSection />
      <ServiceSection />
      <ProjectSection />
      <ElogicalSection />
      <section>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <hr className="my-4" />
            </div>
          </div>
        </div>
      </section>
      {/* Logo Strip */}
      <section>
        <div className="container">
          <div className="row g-4 my-5 justify-content-center">
            {[...Array(5)].map((_, index) => (
              <div
                className="col-6 col-sm-4 col-md-2 d-flex justify-content-center"
                key={index}
              >
                <img
                  className="w-100 hover-logoipsum"
                  src={logoipsum}
                  alt="Logo"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ReviewSection />
      <BenefitSection />
      <TeamSection />
    </>
  );
}
