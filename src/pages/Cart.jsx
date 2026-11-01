import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice,
    itemCount
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Cart</h1>
      <p>Total Items: {itemCount}</p>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>

            <label>
              Quantity:{' '}
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => {
                  const quantity = Number(e.target.value);

                  if (quantity >= 1) {
                    updateQuantity(item.id, quantity);
                  }
                }}
              />
            </label>

            <p>
              Subtotal: ₹{item.price * item.quantity}
            </p>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <h2>Total Amount: ₹{totalPrice}</h2>

        <Link to="/checkout" className="shop-button">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}

export default Cart;