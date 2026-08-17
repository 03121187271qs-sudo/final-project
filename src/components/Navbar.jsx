function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  user,
  onLogout,
}) {
  return (
    <header className="navbar">

      <button
        className="logo"
        onClick={() =>
          onNavigate("home")
        }
      >
        CARRYORA
      </button>

      <nav className="nav-links">

        <button
          onClick={() =>
            onNavigate("home")
          }
        >
          Home
        </button>

        <button
          onClick={() =>
            onNavigate("shop")
          }
        >
          Collection
        </button>

        <button
          onClick={() =>
            onNavigate("wishlist")
          }
        >
          Wishlist ({wishlistCount})
        </button>

        <button
          onClick={() =>
            onNavigate("cart")
          }
        >
          Cart ({cartCount})
        </button>

        {user && (
          <button
            className={
              currentPage === "add-product"
                ? "active"
                : ""
            }
            onClick={() =>
              onNavigate("add-product")
            }
          >
            Add Product
          </button>
        )}

      </nav>

      <div className="nav-right">

        {user ? (
          <button
            className="cart-nav-button"
            onClick={onLogout}
          >
            Logout
          </button>
        ) : (
          <button
            className="cart-nav-button"
            onClick={() =>
              onNavigate("auth")
            }
          >
            Login
          </button>
        )}

        <button
          className="cart-nav-button"
          onClick={() =>
            onNavigate("cart")
          }
        >
          Bag
          <span>{cartCount}</span>
        </button>
        

      </div>

    </header>
  );
}

export default Navbar;