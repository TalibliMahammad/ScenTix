import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Basket from "./pages/Basket";
import Favorites from "./pages/Favorites";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { Toaster } from "react-hot-toast";

function App() {


  return (
    <div className="flex flex-col gap-5  bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: '#1f2937', // Tailwind-dəki bg-gray-800 tünd fonu
            color: '#fff',
          },
        }} 
      />
      
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/basket" element={<Basket />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>

   
    
    </div>
  );
}

export default App;