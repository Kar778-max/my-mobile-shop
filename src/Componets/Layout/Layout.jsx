import React, { useState } from "react";
import Header from "../../Componets/Header/Header";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";


const Layout = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
       
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const totalPrice = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const totalItems = cart.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <div>
      <Header/>
      <Outlet context={{ addToCart, cart, totalPrice }} />
      <Footer />
    </div>
  );
};

export default Layout;