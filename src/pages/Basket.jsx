import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalContext'

const Basket = () => {
 const {basket} = useContext(GlobalContext);
 const totalPrice  = basket.reduce((acc,item)=> acc +item.price, 0).toFixed(2);


if(basket.length === 0){
  return(
    <div   className='text-center py-20 text-xl text-gray-400'>
      Your basket is empty.
    </div>
  )
}



 return (
    <div className="container mx-auto p-6 text-white">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Səbətdəki Məhsulların Siyahısı */}
        <div className="lg:col-span-2 space-y-4">
          {basket.map((item, index) => (
            <div 
              key={index} // Eyni məhsuldan bir neçə dənə atıla bilər deyə index istifadə edirik
              className="bg-[#1f2937] p-4 rounded-xl flex items-center justify-between border border-gray-700"
            >
              <div className="flex items-center gap-4">
                <img src={item.thumbnail} alt={item.title} className="w-16 h-16 object-contain bg-[#2c333a] p-2 rounded-lg" />
                <div>
                  <h3 className="font-semibold text-[#a3e635]">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.category}</p>
                </div>
              </div>
              <div className="text-xl font-bold">${item.price}</div>
            </div>
          ))}
        </div>

        {/* Sifarişin Xülasəsi (Order Summary) */}
        <div className="bg-[#1f2937] p-6 rounded-xl border border-gray-700 h-fit">
          <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Order Summary</h2>
          <div className="flex justify-between mb-2">
            <span className="text-gray-400">Items count:</span>
            <span>{basket.length}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t border-gray-700 pt-4 mt-4">
            <span>Total Price:</span>
            <span className="text-[#a3e635]">${totalPrice}</span>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl mt-6 transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Basket;
