import React from "react";
import { createHashRouter, RouterProvider } from "react-router-dom"; // 👈 BrowserRouter ki jagah HashRouter
import Home from "./components/Home/Home";
import Fruits from "./components/Fruits/Fruits";
import Dairy from "./components/Dairy/Dairy";
import SeaFood from "./components/SeaFood/SeaFood";
import AllProducts from "./components/AllProducts/AllProducts";
import Layout from "./components/Layout/Layout";
import ShopNow from "./components/ShopNow/ShopNow";

const App = () => {
  const router = createHashRouter([
    // 👈 BrowserRouter -> HashRouter
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/fruits", element: <Fruits /> },
        { path: "/dairy", element: <Dairy /> },
        { path: "/seefood", element: <SeaFood /> },
        { path: "/allproducts", element: <AllProducts /> },
        { path: "/shopnow", element: <ShopNow /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;

// import React from "react";
// import Home from "./components/Home/Home";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Fruits from "./components/Fruits/Fruits";
// import Dairy from "./components/Dairy/Dairy";
// import SeaFood from "./components/SeaFood/SeaFood";
// import AllProducts from "./components/AllProducts/AllProducts";
// import Layout from "./components/Layout/Layout";
// import ShopNow from "./components/ShopNow/ShopNow";

// const App = () => {
//   const router = createBrowserRouter([
//     {
//       path: "/",
//       element: <Layout />,
//       children: [
//         {
//           path: "/",
//           element: <Home />,
//         },
//         {
//           path: "/fruits",
//           element: <Fruits />,
//         },
//         {
//           path: "/dairy",
//           element: <Dairy />,
//         },
//         {
//           path: "/seefood",
//           element: <SeaFood />,
//         },
//         {
//           path: "/allproducts",
//           element: <AllProducts />,
//         },
//         {
//           path: "/shopnow",
//           element: <ShopNow />,
//         },
//       ],
//     },
//   ]);

//   return <RouterProvider router={router} />;
// };
// export default App;
