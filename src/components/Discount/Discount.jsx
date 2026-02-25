import React from "react";
import Button from "../Button/Button";
import FreshFruits from "../../assets/fresh-fruits.png";

const Discount = () => {
  return (
    <section
      className="bg-zinc-100 bg-right bg-no-repeat bg-contain"
      style={{ backgroundImage: `url(${FreshFruits})` }}
    >
      <div className="flex md:bg-transparent bg-zinc-100 max-w-[1400px] mx-auto px-10 py-10">
        <span className="md:text-9xl text-5xl text-orange-500 font-bold transform rotate-90 h-fit self-center">
          20%
        </span>

        <div className="max-w-[700px]">
          <h3 className="md:text-7xl text-4xl text-zinc-800 font-bold ">
            First Order Discount!
          </h3>
          <p className="text-zinc-600 my-6">
            What is Lorem Ipsum? Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s,
          </p>
          <Button content="Get a Discount" />
        </div>
      </div>
    </section>
  );
};

export default Discount;
