
import React, {  useState } from 'react'
import dummyAddress from "../../assets/tofu.png"

const OrderSummary = ({cart,navigate,subtotal,shippingFee,orderTotal,setOrderPlaced,setOrderSummary,setCart}) => {

const handlePlaceorder=()=>{
    setOrderSummary(false)
    setOrderPlaced(true)
    setCart([]);
}
    const [address,setAddress]=useState(null);
    const [showAddress,setShowAddress]=useState(false);
    const [selectedAddress,setSelectedAddress]=useState(dummyAddress[0]);
    const [paymentOption,setPaymentOption]=useState("COD");

  return ( 
      <section className='flex justify-center items-center bg-black/95 fixed inset-0 z-40'>
<div className='bg-zinc-100 p-8 w-[600px] rounded-lg border-1 border-zinc-300'>
    <h2 className='text-3xl text-zinc-800 font-bold mb-5 text-center'>Order Summary</h2>

<div>
    <div>
        {
cart.map(item=>(
    <div  key={item.id}className='flex justify-between items-center border-b-1 border-zinc-300'>
        <span className='text-zinc-800 py-2'>{item.name}(x{item.quantity})</span>
        <span className='text-zinc-800 py-2'>${(item.price*item.quantity).toFixed(2)}</span>
    </div>
))
        }
    </div>

<div className='flex justify-between pt-3'>
    <span className='text-zinc-800'>SubTotal</span>
    <span className='text-zinc-800'>${subtotal.toFixed(2)}</span>
</div>
<div className='flex justify-between py-3'>
    <span className='text-zinc-800'>Shipping & Handling</span>
    <span className='text-zinc-800'>${shippingFee.toFixed(2)}</span>
</div>
<div className='flex justify-between pt-3 border-t-1 border-zinc-300 mb-5'>
    <span className='text-blue-600 font-bold text-xl'>Order Total</span>
    <span className='text-blue-600 font-bold text-xl'>${orderTotal.toFixed(2)}</span>
</div>

<div className='mb-6 w-[600px]'>
    <p className='text-sm font-medium uppercase'>Delivery address</p>
        <p className='text-gray-500'>
        no address found</p>
    {/* <p className='text-gray-500'>
        {selectedAddress ?`${selectedAddress.street},${selectedAddress.city},
        ${selectedAddress.state},${selectedAddress.country}` : "no address found"}</p> */}
    <button onClick={()=>setShowAddress(!showAddress)} className='text-blue-600 hover:underline cursor-pointer'>Change</button>
    {showAddress&&(
        <div className='absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full'>
            {address.map((address,index)=>(
            <p key={index} onClick={()=>{
                setSelectedAddress(address);
                setShowAddress(false);
            }} className='text-gray-500 p-2 hover:bg-gray-200'>
                {address.street},{address.city},{address.state},{""},
                {address.country},
            </p>
            ))}
            <p onClick={()=>navigate("/add-address")}
            className='text-blue-700 text-center cursor-pointer p-2
            hover:text-blue-500'>
                Add Address
            </p>
        </div>
    )}
</div>
    <p className='text-sm font-medium uppercase mt-6'>Payment Method</p>

    <select onChange={(e)=>setPaymentOption(e.target.value)}
    classname="w-[600px] mt-6 flex justify-between items-center border border-gray-300 bg-white px-3 py-2 outline-none">
        <option value="COD">Cash on Delivery</option>
        <option value="Online">Online Payment</option>
    </select>

</div>
<div className='flex mt-10 gap-x-3'>
    <button className='bg-zinc-800 flex-1 py-3 active:bg-zinc-900 text-white rounded-lg cursor-pointer'onClick={()=>setOrderSummary(false)}>Cancel</button>
    <button className='bg-blue-600 flex-1 py-3 active:bg-blue-700  text-white rounded-lg cursor-pointer' onClick={handlePlaceorder}>Place Order</button>
</div>

</div>

</section>
  )
}

export default OrderSummary
