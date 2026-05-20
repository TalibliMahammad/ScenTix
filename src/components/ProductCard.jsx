import React, { useContext } from "react";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { GlobalContext } from "../context/GlobalContext";

const ProductCard = ({ products }) => {

const { toggleBasket, toggleFavorites, favorites } = useContext(GlobalContext);


  const isFavorite = favorites.some(fav => fav.id === products.id);
  const isInBasket = useContext(GlobalContext).basket.some(item => item.id === products.id);


console.log(products);


return (
    // Əsas konteyner: flex-col sayəsində şəkil, mətn və düymələr alt-alta düzülür
    <div className="bg-[#1f2937] rounded-xl overflow-hidden shadow-xl flex flex-col h-full  w-70 border border-gray-700">
      
      {/* 1. Şəkil Hissəsi */}
      <div className="h-56 bg-[#2c333a] flex items-center justify-center p-4">
        <img 
          src={products.thumbnail} 
          alt={products.title} 
          className="max-h-full object-contain hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* 2. Məzmun Hissəsi */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Başlıq və Təsvir */}
        <h3 className="text-[#a3e635] text-lg font-semibold mb-2 line-clamp-1">
          {products.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-2 mb-4 h-10">
          {products.description}
        </p>
        
        <div className="text-blue-400 text-xs font-medium mb-4 uppercase tracking-wider">
          Category: {products.category}
        </div>

        {/* Qiymət və Reytinq (Yan-yana düzmək üçün flex və justify-between) */}
        <div className="mt-auto">
          <div className="flex justify-between items-center mb-4">
            <span className="text-2xl font-bold text-white">${products.price}</span>
            <div className="text-gray-400 text-xs">
              Rating: <span className="text-yellow-500 font-bold">{products.rating}</span>
            </div>
          </div>

          {/* Düymələr Qrupu */}
          <div className="flex gap-2">
            {/* Səbət Düyməsi */}
            <button 
              onClick={() => toggleBasket(products)}
              className={`bg-blue-600 p-3 rounded-lg text-white transition-colors ${isInBasket ? 'bg-green-500' : ''}`}
              title="Add to Basket"
            >
              <FaShoppingCart />
            </button>

            {/* Sevimlilər Düyməsi */}
            <button 
              onClick={() => toggleFavorites(products)}
              className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg border border-gray-600 transition-colors"
              title="Add to Favorites"
            >
              {isFavorite ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-400" />}
            </button>

            {/* Detal Düyməsi */}
            <button className="flex-grow bg-[#336a86] hover:bg-[#2a566d] text-white text-sm font-semibold py-2 px-3 rounded-lg transition-colors">
              Go Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};



export default ProductCard;