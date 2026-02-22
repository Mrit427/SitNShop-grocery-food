import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'
import product from '../ProductList/ProductList'

const Cards = ({image,name,price,onSale,oldPrice,shopNow}) => {
    

  return (
    <div className='bg-zinc-100 p-5 rounded-xl drop-shadow-[0_4px_25px_rgba(0, 0, 0, 0.5)]'>
        {/* Card Icons */}
        <div className='flex justify-between'>
            <span className='text-3xl text-zinc-300'>
                <FaHeart/>
            </span>
            <button className='bg-gradient-to-b from-orange-400 to-orange-300 to-orange-500 text-white text-xl px-4 py-3 rounded-lg'>
                <FaPlus/>
            </button>
        </div>

        {/* Card Image */}
        <div className='w-full h-50'>
            <img src={image} className='w-full h-full object-contain' />
        </div>

        {/* Card Content */}
        <div className='text-center'>
            <h3 className='text-2xl font-semibold'>{name}</h3>
            <div className='mt-4 mb-3'>
                {
                onSale &&
                (
                    <p  className='text-zinc-600 text-lg font-semibold line-through'>tk {oldPrice.toFixed(2)}</p>
                ) 
                }
                <p  className='text-2xl font-bold'>tk {price.toFixed()}</p>
            </div>
            {/* <Button onClick={()=>shopNow(product)} content="Shop Now"/> */}
            <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer' onClick={()=>shopNow(product)} >
                Shop Now
            </button>
        </div>
    </div>
  )
}

export default Cards
