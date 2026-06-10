function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <div className="card-content">
        <h3>{product.name}</h3>

        <p>
          <strong>Brand:</strong> {product.brand}
        </p>

        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p className="price">
          ₹{product.price}
        </p>

        <p className="rating">
          ⭐⭐⭐⭐⭐ ({product.rating})
        </p>

        <p>
          <strong>Status:</strong> {product.stock}
        </p>

        <button onClick={addToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;