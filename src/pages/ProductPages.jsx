import React from "react";
import ProductCard from "../../components/ProductCard";

export const ProductPages = () => {
  const product = [
    {
      id: 1,
      name: "Asus Laptop",
      price: 1200,
      description: "this is high end laptop is used for game play",
    },
    {
      id: 2,
      name: "Gaming Mouse",
      price: 500,
      description: "this is expert mouse for game play",
    },
    {
      id: 3,
      name: "Mechanical Keyboard",
      price: 150,
      description: "this gaves you touching grate",
    },
  ];

  return (
    <div className="p-[10px] grid grid-cols-3 gap-[20px] m-[50px]">
      {product.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
};

export default ProductPages;
