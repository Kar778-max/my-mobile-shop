import React from 'react';
import './Storys.scss'
import { useLocation, useParams } from 'react-router-dom';
import Back from '../BlocBack/Back';
const Storys = () => {
  const { state } = useLocation();
  const { id } = useParams();
  const product = state?.product;

  if (!product) return <p>No product found for id: {id}</p>;

  return (
    <>
     <Back />
      <div className='porentStory'>
        <div className='Storysimg'>
          <img src={product.thumbnail} alt={product.title} />
        </div>
        <div className='StorysId'>
          <h1>{product.title}</h1>
          <h2>{product.description}</h2>
          <p>Price: ${product.price}</p>
        </div>
      </div>
    </>
  );
};

export default Storys;