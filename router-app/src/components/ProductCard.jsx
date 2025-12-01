import { Link } from "react-router-dom";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt="" />
      <h4>{product.title.slice(0, 20)}...</h4>
      <p>₹ {product.price}</p>

      <Link to={`/product/${product.id}`}>View</Link>

      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
