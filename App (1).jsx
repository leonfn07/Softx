
import React, { useState } from 'react';

const productsData = [
  { id: 1, name: 'Produkt A', price: 19.99, image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Produkt B', price: 29.99, image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Produkt C', price: 39.99, image: 'https://via.placeholder.com/150' },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Mein Shop</h1>
      <div className="grid grid-cols-3 gap-6">
        {productsData.map(product => (
          <div key={product.id} className="border p-4 rounded">
            <img src={product.image} alt={product.name} className="mb-4" />
            <h2 className="font-semibold">{product.name}</h2>
            <p className="mb-2">${product.price.toFixed(2)}</p>
            <button
              onClick={() => addToCart(product)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              In den Warenkorb
            </button>
          </div>
        ))}
      </div>
      <h2 className="text-2xl font-bold mt-8">Warenkorb</h2>
      {cart.length === 0 ? (
        <p>Dein Warenkorb ist leer.</p>
      ) : (
        <ul>
          {cart.map(item => (
            <li key={item.id} className="flex justify-between items-center border-b py-2">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 ml-4"
              >
                Entfernen
              </button>
            </li>
          ))}
          <li className="font-bold mt-4">Gesamt: ${totalPrice.toFixed(2)}</li>
        </ul>
      )}
    </div>
  );
}
