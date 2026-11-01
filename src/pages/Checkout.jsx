import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Checkout() {
  const { cart, totalPrice } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Your cart is empty!');
      navigate('/products');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert('Enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!/^\d{6}$/.test(pincode)) {
      alert('Enter a valid 6-digit PIN code.');
      return;
    }

    const order = {
      orderId: 'ORD' + Date.now(),
      name,
      email,
      phone,
      address,
      city,
      pincode,
      items: cart,
      total: totalPrice,
      paymentMethod: 'Cash on Delivery',
      date: new Date().toLocaleString()
    };

    localStorage.setItem('lastOrder', JSON.stringify(order));
    navigate('/order-confirmation');
  }

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Checkout</h1>
        <p>Your cart is empty. Add products before checkout.</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Shipping Details</h2>

          <label>
            Full Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Mobile Number
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength="10"
              required
            />
          </label>

          <label>
            Address
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </label>

          <label>
            City
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </label>

          <label>
            PIN Code
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              maxLength="6"
              required
            />
          </label>

          <h3>Payment Method</h3>
          <p>Cash on Delivery (COD)</p>

          <button type="submit">Place Order</button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity} = ₹
              {item.price * item.quantity}
            </p>
          ))}

          <h3>Total: ₹{totalPrice}</h3>
        </div>
      </div>
    </div>
  );
}

export default Checkout;