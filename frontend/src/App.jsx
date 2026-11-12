import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'https://bookish-lamp-4gvw64rxppqcqj64-5000.app.github.dev/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(API_URL);
        setProducts(response.data);
      } catch (err) {
        console.error('API Error:', err);

          setError(
              err.response
                    ? `API Error: ${err.response.status} - ${err.response.statusText}`
                          : `Connection Error: ${err.message}`
                            );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <header>
        <h1>CDEProj Store</h1>
        <p>Welcome to our online store</p>
      </header>

      <main>
        <h2>Our Products</h2>

        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products available.</p>
        )}

        <div className="products">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.imageUrl || 'https://placehold.co/300x200'}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <h4>₦{product.price.toLocaleString('en-NG')}</h4>

              <p>Stock: {product.stockQuantity}</p>

              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
