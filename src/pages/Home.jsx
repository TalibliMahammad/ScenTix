import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mx-auto p-6 min-h-[80vh] flex flex-col justify-center items-center text-center">
      <h1 className="text-5xl font-black mb-4 text-white uppercase tracking-wider">
        Welcome to <span className="text-[#a3e635]">E-Perfume Store</span>
      </h1>
      <p className="text-gray-400 max-w-xl text-lg mb-8">
        Discover our exclusive collection of premium fragrances. Quality and authenticity guaranteed with quick regional logistics.
      </p>
      <Link 
        to="/products" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl text-lg shadow-lg hover:scale-105 transition-all"
      >
        Shop Now 🚀
      </Link>
    </div>
  );
};

export default Home;