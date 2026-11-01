import { Link } from 'react-router-dom';
import products from '../products.js';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';

function Home() {
  const featuredProducts = products.slice(0, 3);
  const { addToCart } = useCart();

  return (
    <div className="container">
      <section className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Find the best products at affordable prices.</p>

        <Link to="/products" className="shop-button">
          Shop Now
        </Link>
      </section>

      <h2>Featured Products</h2>

      <div className="product-grid">
        {featuredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;