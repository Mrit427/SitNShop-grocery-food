import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/fruits-and-veggies.png'
import DairyCat from '../../assets/dairy-and-eggs.png'
import SeafoodCat from '../../assets/meat-and-seafood.png'
import Button from '../Button/Button'
import { Link } from 'react-router-dom'
import {motion} from 'framer-motion'

const Category = () => {

    const renderCards = category.map(card=>{
        return(
            //CArd
            <div  data-aos="fade-up" data-aos-delay={card.aosDelay} className='flex-1 basis-[300px] ' key={card.id}>
                {/* Card Image  */}
            <div className=' w-full min-h-[30vh] relative -mb-10'>
                <img src={card.image} className='absolute bottom-0'/>
            </div>

            {/* Card Content?\ */}
            <div className='bg-zinc-100 pt-17 p-8 rounded-xl'>
                <h3 className='text-zinc-800 text-3xl font-bold'>{card.title}</h3>
                <p className='text-zinc-600 mt-3 mb-9'>{card.description}</p>
         <Link to={card.path}className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer'>
            See All
            </Link>
            </div>
            </div>
        )
    })
  
  
    return (
    <div>
        <section>
            <motion.div initial={{opacity:0 ,y:100}}
              whileInView={{opacity:1 ,y:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:0.5,
                          }} className='max-w-[1400px] mx-auto px-10 py-20'>
                <Heading highlight="Shop" heading="By Category"/>

                {/* Category Cards */}
                <div  data-aos="fade-up"  className='flex flex-wrap gap-10 md:mt-15'>
                    {renderCards}
                </div>

            </motion.div>
        </section>
    </div>
  )
}

export default Category

const category = [
    {
        id:1,
        title:'Fruits & Veggies',
        description:'Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.',
        image: FruitsCat,
        aosDelay:'0',
        path:'/fruits'
    },
    {
        id:2,
        title:'Dairy & Eggs',
        description:'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.',
        image: DairyCat,
        aosDelay:'100',
      path:'/dairy'

    },
    {
        id:3,
        title:'Meat & SeaFood',
        description:'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.',
        image: SeafoodCat,
        aosDelay:'300',
        path:'/seafood'

    }
]