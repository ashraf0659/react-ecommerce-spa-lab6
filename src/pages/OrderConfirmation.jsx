import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function OrderConfirmation() {
  const { clearCart } = useCart();

  const savedOrder = localStorage.getItem('lastOrder');
  const order = savedOrder ? JSON.parse(savedOrder) : null;

  function handleContinueShopping() {
    clearCart();
  }

  if (!order) {
    return (
      <div className="container">
        <h1>No Order Found</h1>
        <p>Please place an order first.</p>
        <Link to="/products">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="confirmation-box">
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for shopping with ShopEasy.</p>

        <h2>Order Details</h2>
        <p><strong>Order ID:</strong> {order.orderId}</p>
        <p><strong>Order Date:</strong> {order.date}</p>
        <p><strong>Customer:</strong> {order.name}</p>
        <p><strong>Email:</strong> {order.email}</p>
        <p><strong>Mobile:</strong> {order.phone}</p>
        <p><strong>Delivery Address:</strong> {order.address}, {order.city} - {order.pincode}</p>

        <h2>Products Ordered</h2>

        {order.items.map((item) => (
          <div className="confirmation-item" key={item.id}>
            <span>{item.name} × {item.quantity}</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}

        <h3>Total Amount: ₹{order.total}</h3>
        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
        <p>Please pay in cash when your order is delivered.</p>

        <Link
          to="/products"
          className="shop-button"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderConfirmation;