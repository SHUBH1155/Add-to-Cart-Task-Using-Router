import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [showCartModal, setShowCartModal] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      if (prev.find((item) => item.id === product.id)) return prev;
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const isInCart = (id) => cart.find((item) => item.id === id);

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = totalPrice * 0.1;
  const finalPrice = totalPrice - discount;

  return (
    <>
      <header className="header">
        <h1>Fake Store</h1>
        <div
          className="cart-summary-header clickable"
          onClick={() => setShowCartModal(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setShowCartModal(true);
          }}
          aria-label={`Open cart with ${cart.reduce(
            (acc, item) => acc + item.quantity,
            0
          )} items`}
        >
          Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})
        </div>
      </header>

      <main className="main-container">
        <section className="product-section">
          <h2>Products</h2>
          {loading ? (
            <p>Loading products...</p>
          ) : (
            <div className="product-grid">
              {products.map((product) => {
                const inCart = isInCart(product.id);
                return (
                  <div key={product.id} className="product-card">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="product-image"
                    />
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <p className="product-description">{product.description}</p>

                    {!inCart ? (
                      <button
                        className="btn add-btn"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    ) : (
                      <button
                        className="btn remove-btn"
                        onClick={() => removeFromCart(product.id)}
                      >
                        Remove from Cart
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Cart Modal */}
      {showCartModal && (
        <div className="cart-modal-overlay" onClick={() => setShowCartModal(false)}>
          <div
            className="cart-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-modal-title"
          >
            <button
              className="cart-modal-close"
              onClick={() => setShowCartModal(false)}
              aria-label="Close cart"
            >
              &times;
            </button>
            <h2 id="cart-modal-title">Your Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="cart-item-image"
                      />
                      <div className="cart-item-details">
                        <h3>{item.title}</h3>
                        <p>Price: ${item.price.toFixed(2)}</p>
                        <div className="quantity-controls">
                          <button
                            className="qty-btn"
                            onClick={() => decreaseQty(item.id)}
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              if (val >= 1) {
                                setCart((prev) =>
                                  prev.map((cartItem) =>
                                    cartItem.id === item.id
                                      ? { ...cartItem, quantity: val }
                                      : cartItem
                                  )
                                );
                              }
                            }}
                            aria-label="Quantity"
                          />
                          <button
                            className="qty-btn"
                            onClick={() => increaseQty(item.id)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <p>
                          <strong>Total:</strong> $
                          {(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          className="btn remove-btn"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove from Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <p>
                    <strong>Total Price:</strong> ${totalPrice.toFixed(2)}
                  </p>
                  <p>
                    <strong>Discount (10%):</strong> -${discount.toFixed(2)}
                  </p>
                  <h2>
                    <strong>Final Price:</strong> ${finalPrice.toFixed(2)}
                  </h2>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
