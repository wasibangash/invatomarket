import React from 'react'
import HeroSection from '../../Component/Hero/HeroSection'
import Card from '../../Component/OurServices/Card.jsx'
import renewable from '../../assets/images/renewable.jpg'
import easyimg from '../../assets/images/easy-instalation.jpg'
import lowmain from '../../assets/images/lowmain.jpg'
import abouthero from '../../assets/images/about-hero.jpg'
import ElogicalSection from '../../Component/ElogicalWay/ElogicalSection.jsx'
import ReviewSection from '../../Component/Review/ReviewSection.jsx'
import TeamSection from '../../Component/TeamSection/TeamSection.jsx'
import FrameSection from '../../Component/Hero/FrameSection.jsx'
import play from '../../assets/images/play-button.png'
import frameimg from '../../assets/images/play-backimg.jpg'
import CustomerSection from '../../Component/CustomerCard/CustomerSection.jsx'
import SolarTeamWorkSection from '../../Component/solarteamwork/SolarTeamWorkSection.jsx'
export default function About() {

   const cardData = [
    {
      mainImg: renewable,
      title: "Renewable Source",
      description:
        "High-efficiency panels for residential use lorem lipsem lorem lipsem lorem lipsem.",
    },
    {
      mainImg: easyimg,
      title: "Easy Installation",
      description:
        "Cost-effective solution for small businesses lorem lipsem lorem lipsem lorem lipsem.",
    },
    {
      mainImg: lowmain,
      title: "Low Maintenance",
      description:
        "Compact and portable solar panel kit lorem lipsem lorem lipsem lorem lipsem.",
    },
  ];
  return (
<>
<HeroSection
 className={"text-center h-75"}
  backgroundImage={abouthero}
    subheading={`ABOUT`}
    paragraph={"Specializing in Green Technology"}
    showButton={false}
    showParagraph={true}
  />

   <section className="services-section">
    <div className="container">
    <div className="row">
                <div className="col-12">
                 
                  <div className="container mt-5">
                    <div className="row">
                      {cardData.map((card, index) => (
                        <div
                          className="col-md-4 d-flex justify-content-center"
                          key={index}
                        >
                          <Card 
                            mainImg={card.mainImg}
                            title={card.title}
                            description={card.description}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              </div>
   </section>

   <ElogicalSection />
   <ReviewSection />
   <FrameSection
  backgroundImage={frameimg}
  heading="Explore Our Solar Power Journey"
  play={play}
  videoUrl="https://www.youtube.com/embed/XHOmBV4js_E?autoplay=1"
/>

 <CustomerSection />
 <SolarTeamWorkSection />
   <TeamSection />
</>
  )
}
