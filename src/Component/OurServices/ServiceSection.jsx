import React from 'react'
import Card from './Card.jsx'
export default function ServiceSection() {
    const cardData = [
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
  ];
  return (
<section>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center">
                <div className="text-warning fw-bold fs-3 ms-3 ">___</div>
                <h1 className="fw-light fs-5 m-3"> WHAT WE DO</h1>
                <h2 className="fw-bold fs-1 m-3">Our Services</h2>
              </div>
              <div className="container mt-5">
                <div className="row">
                  {cardData.map((card, index) => (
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
          </div>
        </div>
      </section>  )
}