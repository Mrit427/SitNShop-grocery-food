import React from 'react'
// import grocery from'../../assets/grocery.png'
import M22 from '../../assets/M22.jpg'
import Button from '../Button/Button'
import {motion} from "framer-motion"


const Hero = () => {
  return (
    <section className='min-h-screen max-w-[1400px] mx-auto px-10 bg-white  flex md:flex-row flex-col items-center md:pt-25 pt-35 '>
      {/* Diamond shape div-ti ekhane chilo, ja shoriye deya hoyeche */}
        <div className='relative overflow-hidden px-8  min-h-[550px] sm:min-h-[650px] flex justify-center items-center'>
            
            {/* Hero Content */}
            <div className='flex-1 container pb-8 sm:pb-0'>
<motion.span initial={{opacity:0 ,y:-100}}
              animate={{opacity:1 ,y:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:0.4,
              }} className='bg-orange-100 text-orange-300 text-lg px-5 py-2 rounded-2xl'>Export Best Quality...</motion.span>
<motion.h1 initial={{opacity:0 ,x:-100}}
              animate={{opacity:1 ,x:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:0.4,
              }} className='md:text-7xl/20 text-5xl/14 font-bold mt-4'>
  Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span><br /> In Your City
</motion.h1>
<motion.p initial={{opacity:0 ,y:100}}
              animate={{opacity:1 ,y:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:1,
              }} className='text-zinc-600 md:text-lg text-md max-w-[530px] mt-5 mb-10'>
Bred for a high content of beneficial substances. Our products are all fresh and healthy.
</motion.p>
<Button content="Download App"/>
            </div> 

            {/* Hero Image */}
            <motion.div initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                duration: 0.3,
                delay: 0.2,
                ease: [0, 0.71, 0.2, 1.01],}} className='flex-1'>
                <img src={ M22 } alt="Hero Image" />
            </motion.div>
        {/* </div> */}
      </div>
    </section>
  )
}

export default Hero