import React from 'react'
import { FaTrash } from 'react-icons/fa'

const Wishlist = ({activePanel, handleClose, wishlist, addToCart, clearWishlist, removeItem}) => {
  return (
    <div className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed top-0 right-0 bottom-0 z-[1000] left-auto w-[400px] border-2 border-zinc-300 py-7 transform transition-transform duration-300
    ${activePanel==='Wishlist' ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Heading */}
        <div className='px-10'>
            <h3 className='text-3xl font-bold text-zinc-800 text-center'>Your Wishlist</h3>
        </div>
        
        {/* Wishlist items - Logic fixed based on Cart.jsx */}
        <div className="flex-1 overflow-y-auto">
            {
                wishlist.length === 0 ?
                (<p className="text-zinc-800 text-center">Your wishlist is empty</p>) :
                (
                    wishlist.map((product, index) => {
                        return (
                            <div key={index} className={`flex items-center gap-3 px-5 py-1 border-y-2 border-zinc-300 
                            ${index % 2 === 0 ? 'bg-blue-100' : 'bg-white'} `}>
                                
                                {/* Image */}
                                <div className="w-20 h-20">
                                    <img src={product.image} className='w-full h-full object-contain' alt={product.name}/>
                                </div>
                                
                                {/* Product Details */}
                                <div className='flex-1 '>
                                    <div className='flex justify-between'>
                                        <h4 className='font-semibold text-zinc-800 text-lg text-shadow-lg'>{product.name}</h4>
                                        
                                        {/* Delete Button - Fixed like Cart.jsx */}
                                        <button 
                                            className='w-8 h-8 bg-red-600 rounded-full text-white flex justify-center items-center mr-[27px] cursor-pointer hover:bg-red-800'
                                            onClick={() => removeItem(product)}
                                        >
                                            <FaTrash/>
                                        </button>
                                    </div>
                                    
                                    <div className='flex justify-between mt-3'>
                                        <div>
                                            {product.onSale && (
                                                <p className='text-zinc-600 text-lg font-semibold line-through'>tk {product.oldPrice.toFixed(2)}</p>
                                            )}
                                            <p className='text-2xl font-bold'>tk {product.price.toFixed(2)}</p>
                                        </div>
                                        
                                        <button 
                                            className='bg-gradient-to-t from-orange-400 to-orange-600 text-white text-sm px-5 py-[5px] rounded-full cursor-pointer hover:scale-105 hover:to-orange-800'
                                            onClick={() => addToCart(product)}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                    <p className='text-[10px] text-zinc-500 mt-1'>Added: {product.addedDate}</p>
                                </div>
                            </div>
                        )
                    })
                )
            }
        </div>

        {/* Action Buttons */}
        <div className='flex gap-x-2 px-10'>
            <button className='bg-gradient-to-t from-orange-400 to-orange-600 text-white flex-1 h-[7vh] cursor-pointer hover:scale-105 hover:to-orange-800' onClick={handleClose}>Close</button>
            <button className='bg-gradient-to-t from-orange-400 to-orange-600 text-white flex-1 h-[7vh] cursor-pointer hover:scale-105 hover:to-orange-800' onClick={clearWishlist}>Clear All</button>
        </div>
    </div>
  )
}

export default Wishlist