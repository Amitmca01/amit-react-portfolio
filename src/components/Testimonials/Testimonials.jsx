import React from "react";
import Heading from "../Heading/Heading"; // adjust path if needed
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Customer1 from "../../assets/Customer1.jpg";
import Customer2 from "../../assets/Customer2.jpg";
import Customer3 from "../../assets/Customer3.jpg";
import Customer4 from "../../assets/Customer4.jpg";
import Customer5 from "../../assets/Customer5.jpg";
// // Import Swiper styles
// import "swiper/css";
// import "swiper/css/navigation";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoIosArrowRoundBack,
} from "react-icons/io";
import { FaStar } from "react-icons/fa";

function Testimonials() {
  return (
    <section>
      <div className="bg-zinc-300 py-20 px-6">
        <Heading highlight="Customers" heading=" Saying" />

        {/* Buttons */}
        <div className="flex justify-end mt-2 py-5 gap-x-3">
          <button
            className="custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 bg-zinc-100 
            flex justify-center items-center bg-gradient-to-b from-zinc-100 to-zinc-100 
            hover:to-orange-500 hover:text-white cursor-pointer transition"
          >
            <IoIosArrowBack />
          </button>

          <button
            className="custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 bg-zinc-100 
            flex justify-center items-center bg-gradient-to-b from-zinc-100 to-zinc-100 
            hover:to-orange-500 hover:text-white cursor-pointer transition"
          >
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((item) => {
            return (
              <SwiperSlide className="bg-zinc-100 rounded-xl p-8">
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-red-500 outline outline-orange-500 outline-offset-4">
                    <img
                      src={item.Image}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h1 className="text-xl font-bold">{item.name}</h1>
                    <p className="text-zinc-600">{item.profession}</p>
                    {/* <span>{item.rating}</span> */}
                    {/* if you want ratting in star then, */}
                    {Array.from({ length: item.rating }, (_, index) => {
                      return (
                        <FaStar
                          key={index}
                          className="text-yellow-500 inline-block"
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 min-h-[30vh]">
                  <p className="text-zinc-600">{item.para}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;

const review = [
  {
    id: 1,
    name: "Jonsan",
    profession: "Astrologer",
    rating: 3,
    para: "I love dummy testimonial text! This is an amazing service and it has saved me and my small business so much time. I plan to use it for a long time to come.",
    Image: Customer1,
  },
  {
    id: 2,
    name: "Dam",
    profession: "Farmer",
    rating: 3,
    para: "With dummy testimonial text 2, communication between all of us is far more efficient. A game changer.",
    Image: Customer2,
  },
  {
    id: 3,
    name: "Zamson",
    profession: "Doctor",
    rating: 4,
    para: "Would definitely recommend this website isproviding awsome and will definitely be ordering again. Coordination of activities improved tremendously with this website isproviding awsome .",
    Image: Customer3,
  },
  {
    id: 4,
    name: "Soster",
    profession: "Astrologer1",
    rating: 3,
    para: "I can't say enough about this website isproviding awsome . this website isproviding awsome has really helped our business.",
    Image: Customer4,
  },
  {
    id: 5,
    name: "Jeestpn",
    profession: "Shopkeeper",
    rating: 3,
    para: "I have been using this website isproviding awsome for over a year now and I love it! I can't imagine life without it. It's so easy to use, and the customer service is great.",
    Image: Customer5,
  },
];
