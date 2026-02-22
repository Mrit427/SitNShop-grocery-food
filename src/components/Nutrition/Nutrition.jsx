import React, { useState } from 'react'
import { FaHeart } from 'react-icons/fa'
import { IoSearch } from "react-icons/io5";
import ProductList from '../ProductList/ProductList';
import Chatbot from '../Chatbot/Chatbot'

const Nutrition = ({ shopNow, addToWishlist, wishlist }) => {
  // 1. Create LOCAL state for the search to ensure it works 100%
  const [localSearch, setLocalSearch] = useState("");
  const [activeTab] = useState('All');

  // 2. Filter & Sort Logic
  const filteredItems = (ProductList || [])
    .filter(item => {
      const matchesCategory = activeTab === 'All' || item.category === activeTab;
      const itemName = item.name?.toLowerCase() || "";
      return matchesCategory && itemName.includes(localSearch.toLowerCase().trim());
    })
    // Sort logic: Move items that match the search to the top
    .sort((a, b) => {
      if (!localSearch) return 0;
      const aMatch = a.name.toLowerCase().includes(localSearch.toLowerCase());
      const bMatch = b.name.toLowerCase().includes(localSearch.toLowerCase());
      return bMatch - aMatch; 
    });

  return (
    <div className='max-w-[1300px] mx-auto px-6 py-20'>
        
      
      {/* SEARCH BAR - Integrated right here */}
      <div className='flex justify-center mb-12 mt-10'>
        <div className='relative w-full max-w-lg'>
          <input 
            type="text"
            placeholder="Search products..."
            // Using local state here so it NEVER freezes
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className='w-full pl-12 pr-10 py-4 rounded-xl border-2 border-zinc-200 focus:border-orange-500 outline-none shadow-lg text-lg'
          />
          <IoSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-2xl' />
          
          {localSearch && (
            <button 
              onClick={() => setLocalSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-red-500 font-bold"
            >
              X
            </button>
          )}
        </div>
      </div>

      {/* 2. PRODUCT GRID */}
      <div className='grid grid-cols-1 gap-10 mt-10'>
        {filteredItems.length === 0 ? (
          <div className='text-center py-20'>
            <div className='text-6xl mb-4'></div>
            <p className='text-zinc-400 text-2xl font-semibold'>No Product Found</p>
            <button 
                onClick={() => setSearchTerm("")}
                className='mt-4 text-orange-500 hover:text-orange-600 underline font-medium'
            >
                Clear search and view all
            </button>
          </div>
        ) : (
          filteredItems.map(product => (
            <div 
              key={product.id}
              data-aos="fade-up"
              className='bg-zinc-100 w-full p-6 rounded-2xl border border-zinc-200 hover:scale-[1.02] transition-transform hover:border-orange-300 hover:bg-white hover:shadow-xl group'
            >
              <div className='flex justify-end mb-2'>
                {/* <button className={`text-3xl cursor-pointer
                        ${wishlist?.some(item=> item.id===product.id)?
                             'text-red-600' : 'text-zinc-300'
                    }`}
                         onClick={()=>addToWishlist(product)}
                         >
                            <FaHeart/>
                        </button> */}
              </div>

              <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-center'>
                {/* Image */}
                <div className='flex justify-center bg-white rounded-xl p-4 h-60'>
                  <img src={product.image} alt={product.name} className='w-full h-full object-contain group-hover:scale-110 transition-transform' />
                </div>

                {/* Content */}
                <div className='flex flex-col space-y-4'>
                  <h3 className='text-3xl font-bold text-zinc-800'>{product.name}</h3>
                  <div className='flex flex-col'>
                    {product.onSale && (
                      <span className='text-zinc-400 text-lg line-through'>
                        tk {product.oldPrice?.toFixed(2)}
                      </span>
                    )}
                    <span className='text-3xl font-black text-orange-600'>
                      tk {product.price?.toFixed(2)} <span className='text-sm text-zinc-500 font-normal'>/ {product.quantity}</span>
                    </span>
                  </div>
                  <button 
                    className='bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold px-10 py-4 rounded-xl shadow-lg hover:shadow-orange-200 scale-[1] active:scale-95 transition-all cursor-pointer'
                    onClick={() => shopNow(product)}
                  >
                    Add to Cart
                  </button>
                </div>

                {/* Benefits List */}
                <div className='bg-white/50 p-6 rounded-xl border border-dashed border-zinc-300'>
                  <p className='text-lg font-bold text-zinc-700 mb-3 border-b border-orange-200 pb-1'>Product Benefits:</p>
                  <ul className='space-y-2 list-disc list-inside text-zinc-600 font-medium'>
                    {product.Nutritions_1 && <li>{product.Nutritions_1}</li>}
                    {product.Nutritions_2 && <li>{product.Nutritions_2}</li>}
                    {product.Nutritions_3 && <li>{product.Nutritions_3}</li>}
                    {product.Nutritions_4 && <li>{product.Nutritions_4}</li>}
                  </ul>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
   <Chatbot/>
    </div>
  );
};

export default Nutrition;