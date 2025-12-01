export default function Cart({ cart, removeFromCart }) {
  return (
    <div className="container">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>No items in cart.</p>}

      {cart.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} width="80" />
          <h4>{item.title}</h4>
          <p>₹ {item.price}</p>

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
