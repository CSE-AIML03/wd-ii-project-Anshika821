import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <>
      <Navbar cartCount={cartCount} />

      <img
        className="banner"
        src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400"
        alt="Amazon Banner"
      />

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

      <footer className="footer">
        <p>© 2026 Amazon Clone | Created by Anshika</p>
      </footer>
    </>
  );
}

export default App;