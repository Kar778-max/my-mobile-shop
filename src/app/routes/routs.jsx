import { createBrowserRouter } from "react-router-dom";
import Layout from "../../Componets/layout/layout";
import Home from "../../Pages/Home/Home";
import Products from "../../Pages/Products/Products";
import News from "../../Pages/News/News";
import Storys from "../../Pages/Storys/Storys";
import Market from "../../Componets/Header/market/Market";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/product", element: <Products /> },
      { path: "/news", element: <News /> },
      { path: "/story/:id", element: <Storys /> },
      { path: "/market", element: <Market /> },
    ],
  },
]);