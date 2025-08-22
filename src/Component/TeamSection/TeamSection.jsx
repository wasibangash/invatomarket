// components/TeamSection.js
import React from "react";
import ProfileCard from "./ProfileCard";

import img1 from "../../assets/images/profile1.jpg";
import img2 from "../../assets/images/profile2.jpg";
import img3 from "../../assets/images/profile3.jpg";

export default function TeamSection() {
  const profiles = [
    {
      imageSrc: img1,
      title: "Robert Smith",
      text: "Director",
    },
    {
      imageSrc: img2,
      title: "John Albert",
      text: "Engineer",
    },
    {
      imageSrc: img3,
      title: "Mike Hardson",
      text: "Installar",
    },
  ];

  return (
    <section className="container my-5">
       <div className="text-center">
                <div className="text-warning fw-bold fs-3 ms-3 ">___</div>
                <h1 className="fw-light fs-5 m-3">QUALITY PROFESSIONALS</h1>
                <h2 className="fw-bold fs-1 m-3">Our Team</h2>
              </div>
      <div className="row justify-content-center mb-5 g-5 md-g-3">
        {profiles.map((profile, index) => (
          <div className="col-md-4 d-flex justify-content-center mb-4" key={index}>
            <ProfileCard
              imageSrc={profile.imageSrc}
              title={profile.title}
              text={profile.text}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
