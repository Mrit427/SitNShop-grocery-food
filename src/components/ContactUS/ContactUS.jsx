import React from 'react'
import Heading from '../Heading/Heading'
import contactUS from '../../assets/contactUS1.jpg'
import {motion} from "framer-motion"
import { IoIosArrowForward } from 'react-icons/io'

const ContactUS = () => {
  return (
    <section className='max-w-[1400px] mx-auto px-20 py-20 '>
        <motion.div initial={{opacity:0 ,y:100}}
              whileInView={{opacity:1 ,y:0}}
              transition={{type:"spring",
                          stiffness:200,
                          damping:10,
                          delay:0.5,
                          }}  className='max-w-[1400px] mx-auto px-10 py-20'>
            <Heading highlight="Contact " heading="With Us"/>

            <div  data-aos="zoom-out-up"
             className='flex  md:flex-row flex-col gap-15 md:gap-5 mt-15'>
                {/* Left Values */}
                <div  data-aos="zoom-in" className='px-10 py-10 bg-gray-50 md:min-h-100 gap-15 flex flex-col justify-between'>
                    <a href="#" className='text-3xl font-bold'>
                Sit<span className='text-orange-300'>N</span>shop
            </a>
            <ul>
                <li><h5 className='text-zinc-1000 '>Mail Us:</h5>
                <a href="#" className='font-semibold tracking-wider hover:text-blue-500'>sitnshop2025@gmail.com</a>
            </li>
            <li>
                <h5 className='text-zinc-1000 '>Hotline:</h5>
                <a href="#" className='font-semibold tracking-wider hover:text-blue-500'>+8801965-529741</a>
            </li></ul>
            <ul>
            <li><h5 className='text-zinc-1000 '>Send message for any question</h5></li>
            
            <li className='flex bg-white p-1 rounded-lg mt-6'>
                            <input type="email" name="email" id="email" autoComplete='off' placeholder='Email' className='h-[5vh] pl-4 flex-1 focus-outline-none'/>
                            
            </li>
            <li className='flex bg-white p-1 rounded-lg mt-6'>
                            <input type="text" name="text" id="text" autoComplete='off' placeholder='Message' className='h-[5vh] pl-4 flex-1 focus-outline-none'/>
                            <button className='bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer'>
                                <IoIosArrowForward/>
                            </button>
            </li>
            </ul>
        

                </div>

               <motion.div initial={{ opacity: 0, scale: 0 }}
                           animate={{ opacity: 1, scale: 1 }}
                           transition={{
                               duration: 0.4,
                               delay: 0.5,
                               ease: [0, 0.71, 0.2, 1.01],}} className='flex-1'>
                               <img src={ contactUS } alt="contactUS" />
                </motion.div></div>
            </motion.div>
            
                <h5 data-aos="zoom-out" className='text-zinc-800 text-2xl text-center font-bold'>We are always active for you</h5>
             
                
            
        
    </section>
  )
}

export default ContactUS