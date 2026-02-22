import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/fresh-fruits.png'
import {motion} from 'framer-motion'


const Discount = () => {
  return (
    <section data-aos='flip-up' className='bg-zinc-100 bg-no-repeat bg-right bg-contain' style={{backgroundImage: `url(${FreshFruits})`}}>
        <div className='md:bg-transparent bg-zinc-100 flex md:flex-row flex-col max-w-[1400px] mx-auto px-10 py-10'>
            <span  data-aos="zoom-in-right" className='md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center'>20%</span>
            
            <div className='max-w-[700px]'>
                <motion.h3 initial={{opacity:0 ,x:100}}
              whileInView={{opacity:1 ,x:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:0.5,
                          }}  className='md:text-7xl text-4xl text-zinc-800 font-bold'>First Order Discount!</motion.h3>
                <motion.p initial={{opacity:0 ,x:-100}}
              whileInView={{opacity:1 ,x:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:0.5,
                          }}  className='text-zinc-800 my-6'>
                    Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials & save your fisrt purchase.
                </motion.p>
                <Button content="Get a Discount"/>
            </div>    
        </div>
    </section>
  )
}
export default Discount