import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";
import ProductCard from "../components/ProductCard";

function Favorites() {
  const { favorites } = useContext(GlobalContext);

  if (favorites.length === 0) {
    return (
      <div className="text-center py-20 text-xl text-gray-400">
        No favorites yet. Start adding some!
      </div>
    );
  }

  return (

  <div className="container mx-auto p-6">
    <h1 className=" text-3xl font-bold mb-8 text-white">Favorites</h1>
  <div  className=" bg-gray-800 p-6  gap-6 rounded-lg shadow-lg ">
  
    <div className=" flex flex-wrap  justify-center gap-8 ">
  {
  favorites.map(item =>(
  <ProductCard key={item.id} products={item} />
    
  ))
  }
    </div>
  </div>
  </div>
  
    
  );
}
  export default Favorites;
  