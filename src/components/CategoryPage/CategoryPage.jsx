import React from 'react'
import Banner from '../Banner/Banner'
import ProductList from '../ProductList/ProductList'
import Navbar from '../Navbar/Navbar'
import Cards from '../Cards/Cards'
import { FaHeart} from 'react-icons/fa'

const CategoryPage = ({tittle,shopNow, addToWishlist,wishlist, bgImage,categories=[]}) => {


    let filteredItems = categories.includes('All')
    ? ProductList
    :ProductList.filter(item=> categories.includes(item.category))
 
const renderProduct = filteredItems.map(product=>{
        return(
            // <Cards image={product.image} name={product.name} price={product.price} onSale={product.onSale} oldPrice={product.oldPrice}/>
            <div  data-aos="fade-down"  data-aos-delay={product.aosDelay}  key={product.id}className='bg-zinc-100 p-5 rounded-lg border-1 border-zinc-300 hover:scale-110 transition'>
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
                                <span  className='text-zinc-600 text-lg font-semibold line-through mr-[16px]'>tk {product.oldPrice.toFixed(2)}</span>
                            ) 
                            }
                            <span  className='text-2xl font-bold'>tk {product.price.toFixed(2)}</span>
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
    <div>
       
      <Banner tittle={tittle} bgImage={bgImage}/>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px]mx-auto px-10'>
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage
