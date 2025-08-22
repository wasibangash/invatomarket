import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import CustomerCard from "./CustomerCard";
import customer1 from "../../assets/images/customer-1.png";
import customer2 from "../../assets/images/customer-2.png";
import customer3 from "../../assets/images/customer-3.png";

export default function CustomerSection() {
  const customers = [
    {
      paragraph:
        "I was very impressed by the new company service lorem ipsum is simply free text used by copytyping refreshing Neque porro est qui dolor ipsum quia.",
      icon: customer1,
      title: "Sarah Albert",
      text: "Customer",
    },
    {
      paragraph:
        "I was very impressed by the new company service lorem ipsum is simply free text used by copytyping refreshing Neque porro est qui dolor ipsum quia.",
      icon: customer2,
      title: "John Doe",
      text: "Customer",
    },
    {
      paragraph:
        "I was very impressed by the new company service lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolor ipsum quia.",
      icon: customer3,
      title: "Lilly Rowe",
      text: "Customer",
    },
  ];

  return (
    <motion.div
      className="container mt-5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Section Heading */}
      <div className="text-center">
        <div className="text-warning fw-bold fs-3 ms-3 mb-4">___</div>
        <h1 className="fw-light fs-5 m-3">Our testimonials</h1>
        <h2 className="fw-bold fs-1 mb-4">Customer Feedback</h2>
      </div>

      {/* Swiper Carousel */}
      <Swiper
        spaceBetween={40}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
        }}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="mt-5 pb-4"
      >
        {customers.map((customer, index) => (
          <SwiperSlide key={index}>
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}
              transition={{ type: "spring", stiffness: 200 }}
              className="d-flex justify-content-center"
            >
              <CustomerCard
                paragraph={customer.paragraph}
                icon={customer.icon}
                title={customer.title}
                text={customer.text}
              />
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
}