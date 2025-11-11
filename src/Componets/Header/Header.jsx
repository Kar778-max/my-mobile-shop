import React from "react";
import "./Header.scss";
import Nav from "./Nav/Nav";
import BlokSearch from "./BlokSearch/BlokSearch";
import { NavLink } from "react-router-dom";
import { LuShoppingCart } from "react-icons/lu";

const Header = ({ cartCount, totalPrice }) => {
    return (
        <div className="porentHeader">
            <Nav />
            <BlokSearch />
            <NavLink to="/market" className="market-link">
                <LuShoppingCart className="marketIcons" />
            </NavLink>
        </div>
    );
};

export default Header;