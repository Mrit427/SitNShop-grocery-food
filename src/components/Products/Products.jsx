import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import Button from '../Button/Button'
import {Link} from 'react-router-dom'
import { FaHeart, FaPlus } from 'react-icons/fa'
import { GoHeartFill } from 'react-icons/go'

const Products = ({searchTerm,shopNow, addToWishlist,wishlist}) => {

    const categories = ['All','Fruits','Vegetables','Dairy','SeaFood']
    const [activeTab,setActiveTab] = useState('All');
    
    
    let filteredItems = ProductList.filter(item=>{
        const matchesCatagory = activeTab === 'All'? 
        ProductList :activeTab === item.category

        const searchedItems = item.name.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCatagory && searchedItems;

    })
    


    const renderCards = filteredItems.slice(0,8).map(product=>{
        return(
            // <Cards image={product.image} name={product.name} price={product.price} onSale={product.onSale} oldPrice={product.oldPrice}/>
            <div   data-aos="fade-up"  data-aos-delay={product.aosDelay} key={product.id}className='bg-zinc-100 p-5 rounded-lg border-1 border-zinc-300 hover:scale-110 transition'>
                    {/* Card Icons */}
                    <div className='flex justify-between item-center'>
                        <button className={`text-3xl cursor-pointer
                        ${wishlist?.some(item=> item.id===product.id)?
                             'text-red-600' : 'text-zinc-300'
                    }`}
                         onClick={()=>addToWishlist(product)}
                         >
                            <FaHeart/>
                        </button>
                        
                    </div>
            
                    {/* Card Image */}
                    <div className='w-full h-50'>
                        <img src={product.image} className='w-full h-full object-contain' />
                    </div>
            
                    {/* Card Content */}
                    <div className='text-center'>
                        <h3 className='text-2xl font-semibold'>{product.name}</h3>
                        <div className='mt-4 mb-3'>
                            {
                            product.onSale &&
                            (
                                <span  className='text-zinc-600 text-lg font-semibold line-through mr-[16px]'>tk {product.oldPrice.toFixed(2)}/{product.quantity}</span>
                                
                            ) 
                            }
                            <span  className='text-2xl font-bold'>tk {product.price.toFixed(2)}/{product.quantity}</span>
                        </div>
                        {/* <Button onClick={()=>shopNow(product)} content="Shop Now"/> */}
                        <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer' onClick={()=>shopNow(product)} >
                            Add to Cart
                        </button>
                    </div>
                </div>
        )
    })
    
    return (
    <section>
        <div id='product-section' className='max-w-[1400px] mx-auto px-10 py-20'>
            <Heading highlight="Our" heading="Products"/>
            
            {/* Tabs */}
            <div data-aos="fade-down" className='flex flex-wrap gap-3 justify-center mt-10'>
                {categories.map(category=>{
                    return(
                        <button key={category} 
                        className={`px-5 py-2 text-lg rounded-lg cursor-pointer
                             ${activeTab=== category ? 'bg-gradient-to-b from-orange-400 to-orange-500 text-white' : 'bg-zinc-100'}`}
                        onClick={()=>setActiveTab(category)}>
                            {category}
                        </button>
                    )
                })}
            </div>

            {/* Product Listing (all products are rendered in this div)*/}
            <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
                {filteredItems.length===0 ?
                <p className='text-center col-span-4 text-zinc-900 text-bold text-3xl'>No Product Found</p>:
                renderCards
                }
            </div>

            <div className='mt-15 mx-auto w-fit'>
<Link to="/allproducts"className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer'>
            View All
            </Link>            
            </div>
        </div>
    </section>
  )
}

export default Products

// onClick={()=>navigate(`/ProductDetails/${product.id}`)}