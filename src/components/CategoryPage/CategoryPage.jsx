import React from "react";
import ProductList from "../ProductList/ProductList";
import Banner from "../Banner/Banner";
import Cards from "../Cards/Cards";
import products from "../ProductList/ProductList";

const CategoryPage = ({ title, bgImage, categories = [] }) => {
  //filter, jis page ko click krega usi page ka srif item hoga...START
  let filterItems = categories.includes("All")
    ? ProductList
    : ProductList.filter((item) => categories.includes(item.category));
  //filter, jis page ko click krega usi page ka srif item hoga...END

  const renderProduct = filterItems.map((product) => {
    return (
      <Cards image={product.image} name={product.name} price={product.price} />
    );
  });

  // const renderProduct = ProductList.map((product) => {
  //   return (
  //     <Cards
  //       key={product.id}
  //       image={product.image}
  //       name={product.name}
  //       price={product.price}
  //     />
  //   );
  // });

  return (
    <div>
      <Banner title={title} bgImage={bgImage} />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10">
        {renderProduct}
      </div>
    </div>
  );
};

export default CategoryPage;
