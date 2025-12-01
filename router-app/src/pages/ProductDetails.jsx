import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setItem(data));
  }, [id]);

  if (!item) return <h3>Loading...</h3>;

  return (
    <div className="container">
      <img src={item.image} width="200" />
      <h2>{item.title}</h2>
      <p>{item.description.slice(0, 200)}...</p>
      <h3>₹ {item.price}</h3>

      <button onClick={() => addToCart(item)}>Add to Cart</button>
    </div>
  );
}
