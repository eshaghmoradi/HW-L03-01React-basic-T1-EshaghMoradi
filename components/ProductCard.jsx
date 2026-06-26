import React from "react";

const ProductCard = ({ name, price, description }) => {
  return (
    <div className="rounded-[8px] overflow-hidden bg-gary border-yellow">
      <h2>{name}</h2>
      <p>{description}</p>
      <div>
        <span>${price}</span>
      </div>
    </div>
  );
};

export default ProductCard;
