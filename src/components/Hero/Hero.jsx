import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section>
      <div className="min-h-screen max-w-[1300px] max-auto px-10 flex pt-25 md:flex-row flex-col">
        {/* {Hero content} */}
        <div className="md:mt-20 mt-5 flex-1">
          <span className="bg-orange-100 text-orange-500 md:text-lg px-5 py-2 rounded-full">
            Export Best Quality...
          </span>
          <h1 className="md:text-7xl/20 text-2xl  font-bold">
            Tasty Organic <span className="text-orange-500">Fruits</span> &{" "}
            <span className="text-orange-500">Veggies</span> in Your City
          </h1>
          <p className="text-zinc-600 text-lg">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          {/* <Button content="Shop Now" /> */}
          <Link
            to="/shopnow"
            className="inline-block mt-5 bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 cursor-pointer hover:to-orange-600 transition-all duration-300"
          >
            Shop Now
          </Link>
        </div>

        {/* {Hero Image} */}
        <div className="flex-1">
          <img src={Grocery} alt="Hero image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
