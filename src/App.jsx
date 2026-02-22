import React, { useContext } from "react";
import Home from './components/Home/Home'
import {Route, RouterProvider, Routes, useLocation } from 'react-router-dom'
import Fruits from './components/Fruits/Fruits'
import Dairy from "./components/Dairy/Dairy";
import SeaFood from "./components/SeaFood/SeaFood";
import AllProducts from "./components/AllProducts/AllProducts";
import Layout from "./components/Layout/Layout";
import AuthAnimated from "./components/AuthAnimated/AuthAnimated";
import AboutUs  from "./components/AboutUs/AboutUs";
import AdminLogin from './components/Admin/AdminLogin';
import AdminLayout from './components/Admin/AdminLayout';
import ContactUS from "../src/components/ContactUS/ContactUS";
import Navbar from "../src/components/Navbar/Navbar";
import Nutrition from "../src/components/Nutrition/Nutrition"
import AddAddress from "../src/components/AddAddress/AddAddress";
import CategoryDrop from "../src/components/CategoryDrop/CategoryDrop"
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'aos/dist/aos'
import { AppContext } from "./components/AppContext/AppContext";
import Footer from "./components/Footer/Footer";
import OrderSummary from "./components/OrderSummary/OrderSummary";
const App = () =>{
  React.useEffect(()=>{
    AOS.init({
      offset:100,
      duration:300,
      easing:'ease-in-sine',
      delay:30
    });
    AOS.refresh();
  },[]);

  const {isSeller,setshowUserLogin} = useContext(AppContext);
   const isSellerPath=useLocation().pathname.includes("seller");
  // const {admin} = useContext(AppContext)

  return(
    <>
    <div>
       {isSellerPath ?null:<Navbar/>}
       {/* {setshowUserLogin?<AuthAnimated/>:null} */}

        <div><Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/fruits' element={<Fruits/>}/>
          <Route path='/dairy' element={<Dairy/>}/>
          <Route path='/seafood' element={<SeaFood/>}/>
          <Route path='/aboutus' element={<AboutUs/>}/>
          <Route path='/allproducts' element={<AllProducts/>}/>
          <Route path='/ContactUS' element={<ContactUS/>}/>
          <Route path='/login' element={<AuthAnimated/>}/>
          <Route path='/AdminLogin' element={<AdminLogin/>}/>
          <Route path='/addaddress' element={<AddAddress/>}/>
          <Route path='/ordersummary' element={<OrderSummary/>}/>
          <Route path='/CategoryDrop' element={<CategoryDrop/>}/>
          <Route path='/Nutrition' element={<Nutrition/>}/>
        </Routes>
        </div>
        {isSellerPath ?null:<Footer/>}
      </div>
    </>
  )
   
}

export default App