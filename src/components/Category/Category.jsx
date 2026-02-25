import React from "react";
import Heading from "../Heading/Heading";
import FruitsCat from "../../assets/fruits-and-veggies.png";
import DairyCat from "../../assets/dairy-and-eggs.png";
import SeaFoodCat from "../../assets/meat-and-seafood.png";
import { Link } from "react-router-dom";

const Category = () => {
  const renderCards = category.map((card) => {
    return (
      // Card
      <div className="flex-1 basis-[300px] key={card.id}">
        {/* Card Image */}
        <div className="w-full min-h-[30vh] relative -mb-10">
          <img src={card.image} className="absolute bottom-0" />
        </div>

        {/* Card Content */}
        <div className="bg-zinc-100 pt-17 p-8 rounded-xl">
          <h3 className="text-zinc-800 text-3xl font-bold mb-3">
            {card.title}
          </h3>
          <p className="text-zinc-600 mt-3m mb-2">{card.discription}</p>

          <Link
            to={card.path}
            className="inline-block mt-5 bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 cursor-pointer hover:to-orange-600 transition-all duration-300"
          >
            See All
          </Link>
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Shop" heading=" by Category" />
        {/* Category Card */}
        <div className="flex flex-wrap gap-10 mt-15">{renderCards}</div>
      </div>
    </section>
  );
};

export default Category;

const category = [
  {
    id: 1,
    title: "Fruits & Veggies",
    discription:
      "Bread for a high content of benificial substance. Our product are all fresh and healthy.",
    image: FruitsCat,
    path: "/fruits",
  },
  {
    id: 2,
    title: "Dairy & Eggs",
    discription:
      "Bread for a high content of benificial substance. Our product are all fresh and healthy.",
    image: DairyCat,
    path: "/dairy",
  },
  {
    id: 3,
    title: "Meat & SeaFood",
    discription:
      "Bread for a high content of benificial substance. Our product are all fresh and healthy.",
    image: SeaFoodCat,
    path: "/seefood",
  },
];
