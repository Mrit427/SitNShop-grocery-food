import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling } from 'react-icons/fa'
import { FaShield } from 'react-icons/fa6'
import Basket from '../../assets/basket-full-vegetables.png'
import {motion} from 'framer-motion'



const Values = () => {
    
    const leftValues = value.slice(0,2).map(item=>{
        return(
            <div key={item.id} className='flex md:flex-row-reverse items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>

                <div className='md:text-right'>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

        
    const rightValues = value.slice(2).map(item=>{
        return(
            <div key={item.id} className='flex items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>

                <div>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

  
    return (
    <section>
        <motion.div initial={{opacity:0 ,y:100}}
              whileInView={{opacity:1 ,y:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:0.5,
                          }}  className='max-w-[1400px] mx-auto px-10 py-20'>
            <Heading highlight="Our" heading="Value"/>

            <div 
             className='flex md:flex-row flex-col gap-15 md:gap-5 mt-15'>
                {/* Left Values */}
                <div  data-aos="zoom-in" className='md:min-h-100 gap-15 flex flex-col justify-between'>
                    {leftValues}
                </div>

                <div className='md:flex w-1/2 hidden'>
                    <img src={Basket} />
                </div>

                {/* Right Values */}
                <div  data-aos="zoom-in" className='md:min-h-100 gap-15 flex flex-col justify-between'>
                    {rightValues}
                </div>
            </div>
        </motion.div>
    </section>
  )
}

export default Values

const value = [
    {
        id:1 ,
        title: 'Trust',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaHeart/>
    },
    {
        id:2 ,
        title: 'Always Fresh',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaLeaf/>
    },
    {
        id:3,
        title: 'Food Safety',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaShield/>
    },
    {
        id:4 ,
        title: '100% Organic',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaSeedling/>
    }
]