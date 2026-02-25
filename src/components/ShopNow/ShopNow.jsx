import React from "react";
import CategoryPage from "../CategoryPage/CategoryPage";
import BgSeaFood from "../../assets/all-banner.jpg";

const ShopNow = () => {
  return (
    <div>
      <CategoryPage title="Shop Now" bgImage={BgSeaFood} categories={["All"]} />
    </div>
  );
};

export default ShopNow;
