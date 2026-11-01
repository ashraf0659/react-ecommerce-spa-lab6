import { useParams, Link } from 'react-router-dom';
import products from '../products.js';
import { useCart } from '../context/CartContext.jsx';

function ProductDetails() {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(productId)
  );

  if (!product) {
    return (
      <div className="container">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="product-details">
<img
  src={product.image}
  alt={product.name}
  style={{
    width: '300px',
    height: '300px',
    objectFit: 'contain',
    display: 'block',
    backgroundColor: 'white'
  }}
/>
        <div>
          <h1>{product.name}</h1>
          <h2>Price: ₹{product.price}</h2>
          <p>Category: {product.category}</p>
          <p>{product.description}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>

          <Link to="/products" className="back-link">
            Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;