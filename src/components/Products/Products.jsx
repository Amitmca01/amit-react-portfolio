import React, { useState } from "react";
import Heading from "../Heading/Heading";
import ProductList from "../ProductList/ProductList";
import Cards from "../Cards/Cards";
import { Link } from "react-router-dom";

const Products = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setActivetab] = useState("All");

  let filtreditems =
    activeTab === "All"
      ? ProductList
      : ProductList.filter((item) => item.category === activeTab);

  const renderCards = filtreditems.slice(0, 8).map((Product) => {
    return (
      <Cards image={Product.image} name={Product.name} price={Product.price} />
    );
  });

  return (
    <section>
      <div className="max-w-[1400] mx-auto px-10 py-20 ">
        <Heading highlight="Our" heading=" Products" />

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {categories.map((category) => {
            return (
              <button
                key={category}
                className={`px-5 py-2 text-lg rounded-lg cursor-pointer  ${
                  activeTab === category
                    ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white"
                    : "bg-zinc-100"
                }`}
                onClick={() => {
                  setActivetab(category);
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Listin */}
        <div className="grid grid-col-1 md:grid-cols-4 gap-9 mt-10">
          {renderCards}
        </div>
        <div className="mx-auto w-fit">
          <Link
            to="./allproducts"
            className="inline-block mt-8 bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 cursor-pointer hover:to-orange-600 transition-all duration-300"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
