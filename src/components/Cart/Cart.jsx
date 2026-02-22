import React from 'react'
import ProductList from '../ProductList/ProductList'
import { FaPlus, FaTrash } from 'react-icons/fa'
import { FaMinus } from 'react-icons/fa6'

const Cart = ({activePanel,handleClose,cart,removeItem,quantityIncrement,quantityDecrement,subtotal,shippingFee,orderTotal,setOrderSummary}) => {
  return (
    /* Shudhu niche z-40 kete z-[1000] kora hoyeche jate Navbar er upore thake */
    <div className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed top-0 right-0 bottom-0 z-[1000] left-auto w-[400px] border-2 border-zinc-300 py-7 transform transition-transform duration-300
    ${activePanel==='Cart'?'translate-x-0':'translate-x-full'}`}>
        {/* Heading */}
        <div className='px-10'>
            <h3 className='text-3xl font-bold text-zinc-800 text-center'>Your Cart</h3>
        </div>
        
        {/* Cart item */}
        <div className="flex-1 overflow-y-auto">
            {
                cart.length ==0 ?
                (<p className="text-zinc-800 text-center">Your Cart Is Empty</p>):
                (
                cart.map((product,index) => {
                    return(
                        <div key={index} className={`flex items-center gap-3 px-5 py-1 border-y-2 border-zinc-300 
                        ${index%2 === 0 ? 'bg-blue-100':'bg-white'} `}>
                {/* Cart Image */}
                <div className="w-20 h-20">
                    <img src={product.image} className='w-full h-full object-contain'/>
                </div>
                
                {/* Product Deatails */}
                <div className='flex-1 '>
                    <div className='flex justify-between'>
                        <h4 className='font-semibold text-zinc-800 text-lg text-shadow-lg'>{product.name} </h4>
                        <button className='w-8 h-8 bg-red-600 rounded-full text-white flex justify-center items-center mr-[27px] cursor-pointer hover:bg-red-800'
                        onClick={()=>removeItem(product)}>
                            <FaTrash/>
                        </button>
                    </div>
                    <div className='flex justify-between mt-3'>
                        <div className='mt-4 mb-3'>
                            {
                            product.onSale &&
                            (
                                <p  className='text-zinc-600 text-lg font-semibold line-through'>tk {product.oldPrice.toFixed(2)}</p>
                            ) 
                            }
                            <p  className='text-2xl font-bold'>tk {product.price.toFixed(2)}</p>
                        
                            <p  className='text-2xl font-bold'>Total:tk {(product.price * product.quantity).toFixed(2)}</p>
                        </div>
                        <div className='flex gap-2'>
                            <button className='w-7 h-7 bg-orange-500 rounded-full text-white flex justify-center items-center text-[14px] cursor-pointer hover:bg-orange-800' onClick={()=>quantityDecrement(product)}>
                                <FaMinus/>
                            </button>
                            <span>{product.quantity}</span>
                            <button className='w-7 h-7 bg-orange-500 rounded-full text-white flex justify-center items-center text-[14px] cursor-pointer hover:bg-orange-800' onClick={()=>quantityIncrement(product)}>
                                <FaPlus/>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
                    )
                }))
            }
                
            
        </div>

        {/* Cart Total */}
        <div className='px-10 border-y border-zinc-300'>
            <div className='flex justify-between pt-2'>
                <span className='text-zinc-800'>Subtotal</span>
                <span className='text-zinc-800'>Taka {subtotal.toFixed(2)}</span>
            </div>
            <div className='flex justify-between py-2'>
                <span className='text-zinc-800'>Shipping & Handling</span>
                <span className='text-zinc-800'>Taka {shippingFee.toFixed(2)}</span>
            </div>
            <div className='flex justify-between py-2 border-t border-zinc-300'>
                <span className='text-lg text-orange-600 font-bold'>Order Total</span>
                <span className='text-lg text-orange-600 font-bold'>Taka {orderTotal.toFixed(2)}</span>
            </div>
        </div>

        {/* button */}
        <div className='flex gap-x-2 px-10'>
            <button className='bg-gradient-to-t from-orange-400 to-orange-600 text-white flex-1 h-[7vh] cursor-pointer hover:scale-105 hover:to-orange-800' onClick={handleClose}>Close</button>
            <button className={` text-white flex-1 h-[7vh] hover:scale-105 hover:to-orange-800
            ${cart.length === 0 ? 'bg-gradient-to-t from-gray-800 to-zinc-200 cursor-not-allowed':'bg-gradient-to-t from-orange-400 to-orange-600 cursor-pointer'} `}
            disabled={cart.length===0} onClick={()=>setOrderSummary(true)}>
                Check Out
                </button>
        </div>
    </div>
  )
}

export default Cart