// src/App.js
import React, { useState } from 'react';
import './index.css';

const menu = {
  'Continental': [
    {
      name: 'Pasta Alfredo',
      price: '₹250',
      img: 'pasta.jpg',
    },
    {
      name: 'Grilled Sandwich',
      price: '₹150',
      img: 'https://source.unsplash.com/400x300/?sandwich',
    },
  ],
  'North Indian': [
    {
      name: 'Paneer Butter Masala',
      price: '₹200',
      img: 'https://source.unsplash.com/400x300/?paneer',
    },
    {
      name: 'Butter Naan',
      price: '₹100',
      img: 'https://source.unsplash.com/400x300/?naan',
    },
  ],
  'South Indian': [
    {
      name: 'Masala Dosa',
      price: '₹120',
      img: 'https://source.unsplash.com/400x300/?dosa',
    },
    {
      name: 'Idli Sambhar',
      price: '₹90',
      img: 'https://source.unsplash.com/400x300/?idli',
    },
  ],
  'Beverages': [
    {
      name: 'Cold Coffee',
      price: '₹80',
      img: 'https://source.unsplash.com/400x300/?coffee',
    },
    {
      name: 'Lassi',
      price: '₹70',
      img: 'https://source.unsplash.com/400x300/?lassi',
    },
  ],
};

const App = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const categories = ['All', ...Object.keys(menu)];

  const filteredMenu =
    selectedCategory === 'All'
      ? Object.entries(menu).flatMap(([cat, items]) => items.map(item => ({ ...item, category: cat })))
      : menu[selectedCategory].map(item => ({ ...item, category: selectedCategory }));

  return (
    <div className="bg-gradient-to-br from-yellow-50 to-pink-100 min-h-screen font-sans">
      {/* Navbar */}
      <nav className="bg-pink-400 px-8 py-5 shadow-xl flex justify-between items-center rounded-b-3xl">
        <h1 className="text-3xl font-extrabold text-white tracking-wider animate-pulse">FoodieHub 🍱</h1>
        <div className="text-white font-semibold text-lg">
          🛒 Cart <span className="bg-white text-pink-500 px-2 py-0.5 rounded-full font-bold">{cart.length}</span>
        </div>
      </nav>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 justify-center my-10 px-4">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-5 py-2.5 rounded-full font-semibold shadow-md transition-all duration-300 hover:scale-110 hover:shadow-xl ${
              selectedCategory === category
                ? 'bg-pink-500 text-white'
                : 'bg-white text-pink-500 border border-pink-300 hover:bg-pink-100'
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 px-6 pb-20">
        {filteredMenu.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 hover:shadow-pink-300 transition-all duration-300"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-56 object-cover rounded-t-3xl"
            />
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-800 mb-1 tracking-wide">{item.name}</h3>
              <p className="text-gray-600 mb-4 font-medium">{item.price}</p>
              <button
                className="w-full bg-pink-400 hover:bg-pink-500 text-white px-4 py-2 rounded-full font-semibold transition-transform duration-300 hover:scale-105"
                onClick={() => addToCart(item)}
              >
                🍽️ Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
