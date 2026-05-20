import { useContext } from 'react'; // 1. Bunu əlavə et
import { Link } from 'react-router-dom';
import { GlobalContext } from '../context/GlobalContext'; // 2. Bunu əlavə et

const Navbar = () => {
  const { basket, favorites } = useContext(GlobalContext); // 3. Datalları context-dən çəkirik

  return (
    <nav className="bg-[#1f2937] p-4 flex justify-between items-center shadow-lg border-b border-gray-800">
      <div className="flex gap-6 items-center">
        <Link to="/" className="text-gray-300 hover:text-white transition">Home</Link>
        <Link to="/products" className="text-blue-400 font-bold">Products</Link>
      </div>

      <div className="flex items-center gap-6">
        <input 
          type="text" 
          placeholder="Search products..." 
          className="bg-gray-800 border border-gray-700 text-white px-4 py-1.5 rounded-lg outline-none hidden md:block focus:border-blue-500"
        />

        <div className="flex gap-6">
          <Link to="/favorites" className="relative text-xl hover:scale-110 transition-transform">
            ❤️
            {favorites.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {favorites.length}
              </span>
            )}
          </Link>
          <Link to="/basket" className="relative text-xl hover:scale-110 transition-transform">
            🛒
            {basket.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {basket.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;