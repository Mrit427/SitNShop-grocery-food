import React from 'react'
import {motion} from 'framer-motion'

const Heading = (props) => {
  return (
   <motion.div initial={{opacity:0 ,y:100}}
              whileInView={{opacity:1 ,y:0}}
              transition={{type:"spring",
                          stiffness:100,
                          damping:10,
                          delay:0.5,
                          }} 
   className='w-fit mx-auto'>
                    <h2 className='text-zinc-800 md:text-5xl text-[2.5rem]font-bold'>
                        <span className='text-orange-500'>{props.highlight}</span> {props.heading}
                        </h2>
                    <div className='w-34 h-1 bg-orange-300 md:mt-6 mt-3 ml-auto'></div>
                </motion.div>
  )
}

export default Heading