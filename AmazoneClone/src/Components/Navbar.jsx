function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h1 className="logo">amazon</h1>

      <input
        type="text"
        placeholder="Search Amazon Products..."
        className="search"
      />

      <button className="cart-btn">
        🛒 Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;