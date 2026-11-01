import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Navbar() {
  const { itemCount } = useCart();

  return (
    <nav className="navbar">
      <h2>ShopEasy</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">🛒 Cart ({itemCount})</Link>
      </div>
    </nav>
  );
}

export default Navbar;