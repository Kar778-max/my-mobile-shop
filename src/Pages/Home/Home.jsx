import React, { useEffect, useState } from "react";
import './Home.scss'
import BlokvideoHome from "../BlokVideo/BlokvideoHome";
import Clic from "./Click/Clic";
import Button from "./ClicBuyStory/Button";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        fetch('https://dummyjson.com/products/category/smartphones')
            .then(res => {
                if (!res.ok) throw new Error('Network response was not ok');
                return res.json();
            })
            .then(data => {
                setProducts(data.products);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>⏳ Բեռնվում են մոբայլ ապրանքները...</p>;
    if (error) return <p>❌ Սխալ՝ {error}</p>;

    return (
        <div className="porentProduct">
            <BlokvideoHome />

            <div className="child">
                {products.map(product => (
                    <div key={product.id} className="cards">
                        <img src={product.thumbnail} alt={product.title} />
                        <h3>{product.title}</h3>
                        <p>${product.price}</p>
                        <Button product={product} />
                    </div>
                ))}
            </div>

            <Clic />

        </div>
    );
};

export default Home;