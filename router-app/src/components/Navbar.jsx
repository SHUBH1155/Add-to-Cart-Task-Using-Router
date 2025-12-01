import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav>
      <h2>StoreCart</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}
