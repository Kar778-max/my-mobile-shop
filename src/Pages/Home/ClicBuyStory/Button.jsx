import React from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import "./Button.scss";

const Button = ({ product }) => {
    const navigate = useNavigate();
    const { addToCart } = useOutletContext();

    return (
        <div className="clicStory">
            <button className="buyClic" onClick={() => addToCart(product)}>
                Buy
            </button>
            <button
                className="storysClic"
                onClick={() =>
                    navigate(`/story/${product.id}`, { state: { product } })
                }
            >
                Story
            </button>
        </div>
    );
};

export default Button;