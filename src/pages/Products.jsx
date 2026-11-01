import { useCart } from '../context/CartContext.jsx';
import { useState } from 'react';
import products from '../products';
import ProductCard from '../components/ProductCard';

function Products() {
  const [category, setCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const { addToCart } = useCart();

  
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 1499,
    category: 'Electronics',
    image: '/images/headphones.jpg',
    description: 'High-quality wireless headphones with clear sound.'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 1999,
    category: 'Electronics',
    image: '/images/smartwatch.jpg',
    description: 'A smart watch for everyday use.'
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 1299,
    category: 'Fashion',
    image: '/images/shoes.jpg',
    description: 'Comfortable shoes for running and daily activities.'
  },
  {
    id: 4,
    name: 'Backpack',
    price: 899,
    category: 'Fashion',
    image: '/images/backpack.jpg',
    description: 'A spacious backpack for college and travel.'
  },
  {
    id: 5,
    name: 'Bluetooth Speaker',
    price: 999,
    category: 'Electronics',
    image: '/images/speaker.jpg',
    description: 'A portable speaker with clear audio.'
  },
  {
    id: 6,
    name: 'Wrist Watch',
    price: 799,
    category: 'Fashion',
    image: '/images/wristwatch.jpg',
    description: 'A stylish wrist watch for everyday wear.'
  }
];
 
  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      category === 'All' || product.category === category;

    const minMatch =
      minPrice === '' || product.price >= Number(minPrice);

    const maxMatch =
      maxPrice === '' || product.price <= Number(maxPrice);

    return categoryMatch && minMatch && maxMatch;
  });

  return (
    <div className="container">
      <h1>Our Products</h1>

      <div className="filters">
        <label>
          Category:
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
          </select>
        </label>

        <label>
          Minimum Price:
          <input
            type="number"
            min="0"
            placeholder="Minimum"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </label>

        <label>
          Maximum Price:
          <input
            type="number"
            min="0"
            placeholder="Maximum"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </label>

        <button
          onClick={() => {
            setCategory('All');
            setMinPrice('');
            setMaxPrice('');
          }}
        >
          Clear Filters
        </button>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
             onAddToCart={addToCart}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default Products;