import React from 'react';
// Import the image from the src/assets folder
import login from '../../assets/login.jpg'

import FreshFruits from '../../assets/fresh-fruits.png'
import Button from '../Button/Button'
import{Link} from 'react-router-dom'
import {motion} from "framer-motion"

const AboutUs = () => {
  
  return (
    
    <div>
      <section data-aos="zoom-in-down" className='min-h-screen max-w-[1400px] mx-auto px-10 py-7 bg-white  flex md:flex-row flex-col items-center md:pt-10 pt-15 bg-zinc-100 bg-no-repeat bg-center bg-contain ' style={{backgroundImage: `url(${FreshFruits})`}}>
              <div className='md:bg-transparent bg-zinc-100 flex md:flex-row flex-col max-w-[1400px] mx-auto px-10 py-10'>
                  {/* <span  data-aos="zoom-in-right" className='md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center'>20%</span> */}
                  
                  <div className='max-w-[1700px]'>
                      <motion.p initial={{opacity:0 ,x:100}}
                    whileInView={{opacity:1 ,x:0}}
                    transition={{type:"spring",
                                stiffness:100,
                                damping:10,
                                delay:0.5,
                                }}  className="text-4xl font-semibold text-gray-800 mb-4 leading-relaxed">
                                <span className="text-orange-500"> We are a passionate team</span> committed to delivering innovative solutions. We believe in the power of collaboration, creativity, and a shared vision to drive success.
                            </motion.p>
                      <motion.p initial={{opacity:0 ,x:-100}}
                    whileInView={{opacity:1 ,x:0}}
                    transition={{type:"spring",
                                stiffness:100,
                                damping:10,
                                delay:0.5,
                                }}  className='text-gray-800 my-6'>
                         Our approach is simple: put people first. We focus on building lasting relationships with our clients and partners by providing exceptional service and cutting-edge solutions. 
            <span className="text-orange-600 font-bold"> Continuous learning and growth </span> are at the heart of everything we do, empowering our team and clients alike.
                      </motion.p>
                      <motion.div initial={{opacity:0 ,x:100}}
                    whileInView={{opacity:1 ,x:0}}
                    transition={{type:"spring",
                                stiffness:100,
                                damping:10,
                                delay:0.5,}}
                       className="text-xl font-medium text-gray-800">
             <span className="text-orange-600">Our core values: </span>
             <ul className="list-inside list-disc pl-4">
               <li className=" text-gray-800">Innovation & Creativity</li>
              <li className=" text-gray-800">Collaboration & Teamwork</li>
             <li className=" text-gray-800">Customer Success & Integrity</li>
          </ul>
           </motion.div><br/><br/>
<motion.ul  initial={{opacity:0 ,x:100}}
                    whileInView={{opacity:1 ,x:0}}
                    transition={{type:"spring",
                                stiffness:100,
                                damping:10,
                                delay:0.5,}}  className='hidden md:flex items-center gap-x-4'>
  <li>          
     <Link
  to="/login" data-aos="zoom-in" 
  className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer"
>
    Login
</Link></li>
 <li>
<Link
  to="/login" data-aos="zoom-in" 
  className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer"
>
    Download App
</Link> 
  </li></motion.ul>               </div>    
              </div>
          </section>
    </div>
  );
};

export default AboutUs;
