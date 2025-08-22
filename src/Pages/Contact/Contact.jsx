import React from 'react'
import HeroSection from "../../Component/Hero/HeroSection.jsx";
import contacthero from "../../assets/images/about-hero.jpg";
import ContactSection from './ContactSection.jsx';
export default function Contact() {
  return (
   <>
   <HeroSection
           className={"text-center h-75"}
           backgroundImage={contacthero}
           subheading={`CONTACT US`}
           paragraph={"We'd love to hear from you!"}
            showButton={false}
            showParagraph={true}
         />

         <ContactSection />
   </>
  )
}
