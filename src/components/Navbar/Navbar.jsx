import React, { useEffect, useState , useContext} from 'react';

import { FaHeart } from "react-icons/fa";

import { GoHeart, GoHeartFill } from 'react-icons/go';

import { HiMiniShoppingBag, HiShoppingBag } from "react-icons/hi2";

import { IoSearch } from "react-icons/io5";

import { TbMenu2, TbMenu3 } from "react-icons/tb";

import profileIcon from "../../assets/profileIcon.jpg"

import{Link} from 'react-router-dom';

import { AppContext } from '../AppContext/AppContext';

import Wishlist from '../Wishlist/Wishlist';

import DarkMode from '../DarkMode/DarkMode';



const Navbar = ({handleScroll,setSearchTerm,handlePanel,totalItems,wishlist}) => {

  const [showMenu, setShowMenu] = useState(false);

  const[isScrolled,setIsScrolled] = useState(false);

 

  const { user, setUser,navigate ,setshowUserLogin}=useContext(AppContext);



 

  // Create a helper to check if we are on the Home page

  const isHomePage = location.pathname === "/";

 

  const toggleMenu = () => {

    setShowMenu(!showMenu);

  };



  useEffect(() => {

    const checkScroll = () => {

      // scroll 0 er beshi hole shadow ashbe

      setIsScrolled(window.scrollY > 0);

    };

    window.addEventListener('scroll', checkScroll);

    return () => window.removeEventListener('scroll', checkScroll);

  }, []);



  return (

    <div>

      {/* z-index bariye [999] kora hoyeche jate likha niche thake */}

      <header className={`bg-white fixed top-0 right-0 left-0 z-[999] ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.3)]' : ''}`}>

        <nav className='max-w-[1300px] mx-auto px-12 md:h-[14vh] flex justify-between items-center '>



          {/* Logo */}

          <Link to="/" className='text-3xl font-bold'>

            Sit<span className='text-orange-300'>N</span>shop

          </Link>



          {/* Desktop Menu */}

          <ul className='hidden md:flex items-center gap-x-15'>

            <li>

              <a href="/" className='font-semibold tracking-wider hover:text-orange-300'>Home</a>

            </li>

            <li>

              <Link to="/AboutUs" className='font-semibold tracking-wider hover:text-orange-300'>About Us</Link>

            </li>

            <li>

              <a href="/ContactUS" className='font-semibold tracking-wider hover:text-orange-300'>Contact Us</a>

            </li>

            <li>

              <div className='relative group'>

                <Link to="/CategoryDrop" className='font-semibold tracking-wider hover:text-orange-300'>Products</Link>

                <ul className='hidden group-hover:block absolute transition-all duration-300  top-3 right-0 bg-gradient-to-br from-orange-300 to-from-orange-100 shadow-md rounded-md border border-gray-200 py-2 w-50 text-sm z-[100]'>

                  <li onClick={()=>{navigate("/fruits")}} className='text-xl p-1.5 cursor-pointer hover:text-2xl transition'>Fruits & Veggies</li>

                  <li onClick={()=>{navigate("/dairy")}} className='text-xl p-1.5 cursor-pointer hover:text-2xl transition'>Dairy & Eggs</li>

                  <li onClick={()=>{navigate("/seafood")}} className='text-xl p-1.5 cursor-pointer hover:text-2xl transition'>Meat & SeaFood</li>

                </ul>

              </div>

            </li>

            <li>

              <Link to="/Nutrition" className='font-semibold tracking-wider hover:text-orange-300'>Nutrition</Link>

            </li>

         

          </ul>



          {/* Nav action */}

          <div className='flex items-center gap-x-5'>

            {isHomePage && (

              <div className='hidden md:flex p-1 border-2 border-orange-300 rounded-full'>

                <input

                  type="text"

                  name="text-desktop"

                  id="text-desktop"

                  placeholder='Search...'

                  autoComplete='off'

                  className='flex-1 h-[5vh] px-3 focus:outline-none'

                  onFocus={handleScroll}

                  onChange={(e) => setSearchTerm(e.target.value)}

                />

                <button className='bg-gradient-to-b from-orange-300 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>

                  <IoSearch />

                </button>

              </div>

            )}



            <a href="#" className='text-[1.7rem] text-zinc-800 cursor-pointer relative' onClick={()=>handlePanel ('Wishlist')}>

              <GoHeartFill/>

              {wishlist?.length>0 &&

              <span className='flex justify-center items-center bg-gradient-to-b from-blue-400 to-blue-800 text-white w-5 h-5 rounded-full text-[14px] absolute top-4 right-3 border-2 border-white'>

                {wishlist?.length || 0}

              </span>

              }

            </a>



            <a href="#" className='text-[1.7rem] text-zinc-800 cursor-pointer relative' onClick={()=>handlePanel ('Cart')}>

              <HiShoppingBag />

              {totalItems>0 &&

              <span className='flex justify-center items-center bg-gradient-to-b from-blue-400 to-blue-800 text-white w-5 h-5 rounded-full text-[14px] absolute top-4 right-4 border-2 border-white'>

                {totalItems}

              </span>

              }

            </a>



            {/* {user?(

              <div className='relative group'>

                <img className='w-10 h-10 rounded-full hover:scale-105 transition' src={profileIcon} alt="profilePic" />

                <ul className='hidden group-hover:block absolute top-12 right-0 bg-gray-400 shadow-md rounded-md border border-gray-200 py-2 w-30 text-sm z-[1000]'>

                  <li onClick={()=>{navigate("/my-orders")}} className='p-1.5 cursor-pointer hover:text-white transition'>My Orders</li>

                  <li onClick={()=>{setUser(null)}} className='p-1.5 cursor-pointer hover:text-white transition'>Logout</li>

                </ul>

              </div>

            ):(

              <Link to="/login" onClick={()=>{setshowUserLogin(true)}} className="hidden md:block px-5 py-2 rounded-full bg-gradient-to-b from-orange-300 to-orange-500 text-white font-semibold hover:scale-105 transition">

                Login

              </Link>

            )} */}

            <Link to="/login" onClick={()=>{setshowUserLogin(true)}} className="hidden md:block px-5 py-2 rounded-full bg-gradient-to-b from-orange-300 to-orange-500 text-white font-semibold hover:scale-105 transition">

                Login

              </Link>



           

            <button onClick={toggleMenu} className='text-zinc-800 text-3xl md:hidden'>

              {showMenu ? <TbMenu3 /> : <TbMenu2 />}

            </button>

          </div>



          {/* Mobile Menu */}

          <ul className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl shadow-xl rounded-xl p-10 items-center gap-x-15 md:hidden absolute top-30 transform -translate-x-1/2 transition-all duration-500 ${showMenu ? "left-1/2" : "-left-1/2"}`}>

            <li><a href="#" className='font-semibold tracking-wider hover:text-orange-300'>Home</a></li>

            <li><a href="#" className='font-semibold tracking-wider hover:text-orange-300'>About Us</a></li>

            <li><a href="#" className='font-semibold tracking-wider hover:text-orange-300'>Contact Us</a></li>

            <li className='flex p-1 border-2 border-orange-300 rounded-full w-full'>

              <input type="text" placeholder='Search...' className='flex-1 h-[5vh] px-3 focus:outline-none bg-transparent' />

              <button className='bg-gradient-to-b from-orange-300 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'><IoSearch /></button>

            </li>

          </ul>

        </nav>

      </header>

    </div>

  );

};



export default Navbar;