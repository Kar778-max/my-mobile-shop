import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import "./Market.scss";
import Delet from "./Delet/Delet";

const Market = () => {
    const { cart, setCart } = useOutletContext();

    const [quantities, setQuantities] = useState(
        cart.reduce((acc, item) => ({ ...acc, [item.id]: item.quantity }), {})
    );

    const plus = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: prev[id] + 1,
        }));

        setCart((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const minus = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: prev[id] > 1 ? prev[id] - 1 : 1,
        }));

        setCart((prev) =>
            prev.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

   const handleDelete = (id) => {
    cart((prev) => prev.filter((item) => item.id !== id));
  };

    const totalPriceAll = cart.reduce(
        (acc, item) => acc + item.price * quantities[item.id],
        0
    );

    return (
        <div className="marketPage">
            <div className="cartList">
                {cart.map((item) => (
                    <div key={item.id} className="cartItem">
                        <div className="imgBloks">
                            <img src={item.thumbnail} />
                        </div>

                        <div className="controls">
                            <button onClick={() => plus(item.id)}>+</button>

                            {quantities[item.id]}

                            <button onClick={() => minus(item.id)}>-</button>
                        </div>

                        <div className="text">
                            <h3>{item.title}</h3>
                            <p>Գին  ${item.price}</p>
                            <p>Ընդամենը՝ ${(item.price * quantities[item.id]).toFixed(2)}</p>
                            <Delet onClick={() => handleDelete(item.id)} />
                        </div>
                    </div>
                ))}

                <h1 className="total">
                    Ընդհանուր գումար՝ ${totalPriceAll.toFixed(2)}
                </h1>
            </div>
        </div>
    );
};

export default Market;