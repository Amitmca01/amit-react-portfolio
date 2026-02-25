import React from "react";
import { FaHeart, FaPlus } from "react-icons/fa";

import Button from "../Button/Button";

const Cards = ({ image, name, price }) => {
  return (
    <div className="bg-zinc-200 p-5 rounded-xl">
      {/* Card Icon */}
      <div className="flex justify-between">
        <span className="text-3xl text-zinc-300">
          <FaHeart />
        </span>
        <button className=" bg-gradient-to-b from-orange-400 to-orange-500 text-white text-xl px-2 py-2 rounded-lg">
          <FaPlus />
        </button>
      </div>

      {/* Card Image */}
      <div className="w-full h-50 bg-300">
        {<img src={image} className="w-full h-full mx-auto object-contain" />}
      </div>

      {/* Card Content */}
      <div className="text-center">
        <h3 className="text-2xl pt-2 font-semibold">{name}</h3>
        <p className="text-2xl font-bold">${price.toFixed(2)}</p>
        <Button content="Shop Now" />
      </div>
    </div>
  );
};

export default Cards;
