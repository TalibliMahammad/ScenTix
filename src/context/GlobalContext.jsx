import { createContext, useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [basket, setBasket] = useState(
    JSON.parse(localStorage.getItem('basket')) || []
  );
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem('favorites')) || []
  );

  useEffect(() => {
    localStorage.setItem('basket', JSON.stringify(basket));
  
  }, [basket]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
   
  }, [favorites]);

 
  const toggleBasket = (product) => {
    const isAlreadyInBasket = basket.some(item => item.id === product.id);
    if (isAlreadyInBasket) {
      setBasket(basket.filter(item => item.id !== product.id));
      toast.error('Product removed from basket!');
    } else {
      setBasket([...basket, product]);
      toast.success('Product added to basket!');
    }
  }; 

  
  const toggleFavorites = (product) => {
    const isAlreadyInFavorites = favorites.some(item => item.id === product.id);
    if (isAlreadyInFavorites) {
      setFavorites(favorites.filter(item => item.id !== product.id));
      toast.error('Product removed from favorites!');
    } else {
      setFavorites([...favorites, product]);
      toast.success('Product added to favorites!');
    }
  };

 
  return (
    <GlobalContext.Provider value={{ basket, favorites, toggleBasket, toggleFavorites }}>
      {children}
    </GlobalContext.Provider>
  );
}; 