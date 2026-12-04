"use client";

import { useState } from "react";
import Product from "../../components/Product";

export default function Store() {
  const [cart, setCart] = useState(0);
  const [total, setTotal] = useState(0);

  const products = [
    { id: 1, name: "Keyboard", price: 49.99 },
    { id: 2, name: "Mouse", price: 24.99 },
    { id: 3, name: "Monitor", price: 149.99 }
  ];

  function addToCart(price: number) {
    setCart(cart + 1);
    setTotal(total + price);
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Store</h1>

      <p>Cart Items: {cart}</p>
      <p>Total: ${total.toFixed(2)}</p>

      <div className="grid grid-cols-3 gap-4 mt-6">
        {products.map((product) => (
          <Product
            key={product.id}
            name={product.name}
            price={product.price}
            onAdd={() => addToCart(product.price)}
          />
        ))}
      </div>

      <button
        className="mt-4"
        onClick={() => {
          setCart(0);
          setTotal(0);
        }}
      >
        Clear Cart
      </button>
    </main>
  );
}