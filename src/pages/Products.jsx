import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";
import useFetchProducts from "../hooks/useFetchProducts";
import { LoaderIcon } from "react-hot-toast";
import { ClipLoader } from "react-spinners";

const Products = () => {

const { products, loading, error } = useFetchProducts('https://dummyjson.com/products', 2000);



  if (loading)
    return <div className="text-center py-20 text-2xl flex items-center justify-center"><span>Yüklənir</span><ClipLoader color="#a3e635" size={50} speedMultiplier={0.8} /></div>;
  if (error)
    return (
      <div className="text-center py-20 text-red-500 text-2xl">{error} ⚠️</div>
    );

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      <div className="bg-gray-800 p-6  gap-6 rounded-lg shadow-lg">
        <div className="flex flex-wrap  justify-center gap-8   ">
          
          {products.map((products) => (
            <ProductCard key={products.id} products={products} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
