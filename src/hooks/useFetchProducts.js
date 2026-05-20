import { useState, useEffect } from 'react';

const useFetchProducts = (url, delay = 2000) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null); // Hər yeni istəkdə xətanı sıfırlayırıq

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Məhsullar yüklənərkən xəta baş verdi.');
        }
        const data = await response.json();

        // Sənin istədiyin süni gecikmə (Timeout) məntiqi
        setTimeout(() => {
          setProducts(data.products || data); // DummyJSON-da data.products olur
          setLoading(false);
        }, delay);

      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [url, delay]);

  // Digər komponentlərin istifadə edə bilməsi üçün state-ləri massiv və ya obyekt olaraq qaytarırıq
  return { products, loading, error };
};

export default useFetchProducts;