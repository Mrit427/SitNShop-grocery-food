import React, { useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Values from '../Values/Values'
import Products  from '../Products/Products'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Testimonials from '../Testimonials/Testimonials'
import Footer from '../Footer/Footer'
import Cart from '../Cart/Cart'
import Wishlist from '../Wishlist/Wishlist'
import OrderSummary from '../OrderSummary/OrderSummary'
import AllProducts from '../AllProducts/AllProducts'
import CategoryPage from '../CategoryPage/CategoryPage'
import OrderPlace from '../OrderPlace/OrderPlace'
import AOS from 'aos'
import "aos/dist/aos.css"
import "aos/dist/aos.js"
import Chatbot from '../Chatbot/Chatbot'


const Home = () => {

  React.useEffect(()=>{
    AOS.init({
      offset:100,
      duration:800,
      easing:"ease-in-sine",
      delay:100,
    });
    AOS.refresh();
  },[])
  

  const [searchTerm, setSearchTerm] = useState('');
  const [activePanel,setActivePanel] = useState(null);
  const [oderSummary,setOrderSummary] = useState(false);
  const [orderPlaced,setOrderPlaced] = useState(false);
  const[wishlist,setWishlist]=useState([]);
  const [cart,setCart] = useState([]);
  

  const subtotal = cart.reduce((acc,item)=> acc + item.price * item.quantity , 0)
  const totalItems = cart.reduce((acc,item)=> acc + item.quantity , 0)
  const shippingFee = totalItems*2;
  const orderTotal = subtotal +shippingFee

  const handleScroll = () =>{
    const section = document.getElementById('product-section');
    if(section){
      section.scrollIntoView({behavior: 'smooth'});
    }
  }

  const handlePanel =(tabName)=>{
    setActivePanel(prev=>(
      prev === tabName? null: tabName
    ))
  }

  const handleClose=()=>setActivePanel(null);

  // Cart theke remove korar jonno
  const removeItem=(product)=>{
    setCart(cart.filter(item=>item.id !== product.id))
  }
  
  // FIX: Wishlist theke remove korar function
  const removeWishlistItem = (product) => {
    setWishlist(wishlist.filter(item => item.id !== product.id));
  };

  const quantityIncrement = (product) =>{
    setCart(cart.map(item=>
      item.id === product.id  ? 
      {...item,quantity: item.quantity + 1} : item
    ))
  }

  const quantityDecrement = (product)=> {
    setCart(cart.map(item=>
      item.id === product.id && item.quantity>1 ?
      {...item,quantity: item.quantity - 1} : item
    ))
  }

  const shopNow =(product)=>{
    const alreadyAdded= cart.find(item=>item.id === product.id);
    if(alreadyAdded){
      alert("Item is already added in the cart")
      return;
    }
    setCart([...cart, {...product,quantity:1}]);
  }

  const addToWishlist =(product)=>{
    const isInWishlist=wishlist.some(item=>item.id===product.id);
    if(isInWishlist){
      setWishlist(wishlist.filter(item=>item.id !== product.id))
    }
    else{
      const addedDate =new Date().toLocaleDateString('en-GB')
      setWishlist([...wishlist,{...product,addedDate}])
    }
  }

  const clearWishlist =()=>{
    setWishlist([]); 
  }

  return (
    <div>
    <Hero/>
    <Navbar
    handleScroll ={handleScroll }
    setSearchTerm ={setSearchTerm}
    handlePanel ={handlePanel }
    totalItems={totalItems}
    wishlist={wishlist}
    />
    <Category/>
    <Values/>
    <Products
    searchTerm={searchTerm} 
    addToWishlist={addToWishlist}
    shopNow ={shopNow}
    wishlist ={wishlist}/>
    <Process/>
    <Testimonials/>
    <Cart
    activePanel={activePanel}
    handleClose={handleClose}
    cart={cart}
    removeItem={removeItem}
    quantityIncrement={quantityIncrement}
    quantityDecrement={quantityDecrement}
    subtotal={subtotal}
    shippingFee={shippingFee}
    orderTotal={orderTotal}
    setOrderSummary={setOrderSummary}
    setCart={setCart}
    />

    {/* FIX: Ekhane removeItem hisebe removeWishlistItem pathano holo */}
    <Wishlist
    activePanel={activePanel}
    handleClose={handleClose}
    wishlist={wishlist}
    addToCart={shopNow}
    clearWishlist={clearWishlist}
    removeItem={removeWishlistItem} 
    />

    {oderSummary&&
        <OrderSummary
        cart={cart}
        subtotal={subtotal}
        shippingFee={shippingFee}
        orderTotal={orderTotal}
        setOrderSummary={setOrderSummary}
        setOrderPlaced={setOrderPlaced}
        setCart={setCart}
    />
    }
    {orderPlaced&&
      <OrderPlace setOrderPlaced={setOrderPlaced}/>
    }
   <Chatbot/>
    </div>
  )
}

export default Home