import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'

import Navbar from '../Navbar/Navbar'
import BgAll from'../../assets/all-banner.jpg'



const AllProducts = () => {
  return (
    
    <div>
      < Navbar />
                <CategoryPage tittle="All Products" bgImage={BgAll} categories={['All']} />
        </div>
  )
}

export default AllProducts