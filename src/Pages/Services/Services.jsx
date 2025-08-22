import React from 'react'
import servicehero from "../../assets/images/about-hero.jpg";
import HeroSection from "../../Component/Hero/HeroSection.jsx";
import Card from '../../Component/OurServices/Card';
function Services() {
 const serviceData = [
    {
      mainImg:
        "https://solam.progressionstudios.com/wp-content/uploads/elementor/thumbs/solar-panel-2021-08-26-13-40-10-utc-piyygrx37izeen4xjaraelk8htt1sfenloragla8iw.jpg",
      title: "Solar Technology",
      description:
        "High-efficiency panels for residential use lorem lipsem lorem lipsem lorem lipsem.",
      cornerImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/icon-1.png",
    },
    {
      mainImg:
        "https://solam.progressionstudios.com/wp-content/uploads/elementor/thumbs/electrician-connecting-solar-panels-2021-09-02-01-01-24-utc-piyyh375hjeu9yojpfmt8iprmg9gcsnfn8l47wtig8.jpg",
      title: "Solar Installation",
      description:
        "Cost-effective solution for small businesses lorem lipsem lorem lipsem lorem lipsem.",
      cornerImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/icon-2.png",
    },
    {
      mainImg:
        "https://solam.progressionstudios.com/wp-content/uploads/elementor/thumbs/t20_Wgdx6m-piyyh52tv7hex6ltegg2di8ot806s6uwbhw36gqq3s.jpg",
      title: "Solar Equipment",
      description:
        "Compact and portable solar panel kit lorem lipsem lorem lipsem lorem lipsem.",
      cornerImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/icon-1.png",
    },
      {
      mainImg:
        "https://solam.progressionstudios.com/wp-content/uploads/elementor/thumbs/foreman-and-businessman-at-solar-energy-station-2021-08-29-01-16-02-utc-piz113mehpdart12f7g3bau50aqxu5xiynk7f0e5d4.jpg",
      title: "Battery Materials",
      description:
        "High-efficiency panels for residential use lorem lipsem lorem lipsem lorem lipsem.",
      cornerImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/icon-4-1.png",
    },
    {
      mainImg:
        "https://solam.progressionstudios.com/wp-content/uploads/elementor/thumbs/young-contemporary-technician-of-customer-service-2021-09-24-03-09-39-utc-1-piz117dr91ig28vlt92ll9vzdu8eoycgb665c48ko8.jpg",
      title: "Charge Controllers",
      description:
        "Cost-effective solution for small businesses lorem lipsem lorem lipsem lorem lipsem.",
      cornerImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/icon-1.png",
    },
    {
      mainImg:
        "https://solam.progressionstudios.com/wp-content/uploads/elementor/thumbs/contractor-showing-installed-solar-panels-2021-09-24-03-45-07-utc-piz111qq41aq4l3sq6mu6bb7tj07erq2ae98gggxpk.jpg",
      title: "Grid Maintenance",
      description:
        "Compact and portable solar panel kit lorem lipsem lorem lipsem lorem lipsem.",
      cornerImg:
        "https://solam.progressionstudios.com/wp-content/uploads/2022/01/icon-1.png",
    },
  ];
  return (
<>
<HeroSection
        className={"text-center h-75"}
        backgroundImage={servicehero}
        subheading={`SERVICES`}
        paragraph={"Helping you save energy and keep the lights on"}
        showButton={false}
        showParagraph={true}
      />

      <div className="project-section mt-5">
        <div className="container mt-5">
                        <div className="row">
                          {serviceData.map((card, index) => (
                            <div
                              className="col-md-4 d-flex justify-content-center"
                              key={index}>
                              <Card
                                mainImg={card.mainImg}
                                title={card.title}
                                description={card.description}
                                cornerImg={card.cornerImg}
                                line={true}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                </div>
</> 
 )
}

export default Services