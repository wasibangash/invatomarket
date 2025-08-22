import React from 'react'
import Review from './Reviewsec.jsx'
export default function ReviewSection() {
    const Reviewsec = [
        {
          number: 68,
          title: "Panels Installed",
          description:
            "High-efficiency panels for residential use lorem lipsem lorem lipsem lorem lipsem.",
          cornerImg:
            "https://solam.progressionstudios.com/wp-content/uploads/2022/01/circle-icon-1.png",
        },
        {
          number: 54,
          title: "Technical Support",
          description:
            "Cost-effective solution for small businesses lorem lipsem lorem lipsem lorem lipsem.",
          cornerImg:
            "https://solam.progressionstudios.com/wp-content/uploads/2022/01/circle-icon-2.png",
        },
        {
          number: 33,
          title: "Years Experience",
          description:
            "Compact and portable solar panel kit lorem lipsem lorem lipsem lorem lipsem.",
          cornerImg:
            "https://solam.progressionstudios.com/wp-content/uploads/2022/01/circle-icon-3.png",
        },
        {
          number: 88,
          title: "Five Star Reviews",
          description:
            "Compact and portable solar panel kit lorem lipsem lorem lipsem lorem lipsem.",
          cornerImg:
            "https://solam.progressionstudios.com/wp-content/uploads/2022/01/circle-icon-4.png",
        },
      ];
  return (
<section className="review-section py-5 mt-5">
        <div className="container mt-5">
          <div className="row">
            {Reviewsec.map((reviewsec, index) => (
              <div
                className="col-md-3 d-flex justify-content-center"
                key={index}
              >
                <Review
                  number={reviewsec.number}
                  title={reviewsec.title}
                  description={reviewsec.description}
                  cornerImg={reviewsec.cornerImg}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}
