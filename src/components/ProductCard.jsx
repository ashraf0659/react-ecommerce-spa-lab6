import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        onError={(e) => {
          console.log('Image failed to load:', product.image);
        }}
      />

      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>

      <Link to={`/products/${product.id}`}>
        View Details
      </Link>

      <br />
      <br />

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
