import { useEffect, useState } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Auth from "./components/Auth";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Checkout from "./pages/Checkout";
import AddProduct from "./pages/AddProduct";

import { supabase } from "./supabase/supabaseClient";

function App() {
  const [page, setPage] = useState("home");

  const [cart, setCart] = useState([]);

  const [wishlist, setWishlist] = useState([]);

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    setUser(user);
    setLoading(false);
  }

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setPage("cart");
  }

  function increaseQuantity(id) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  }

  function decreaseQuantity(id) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== id
      )
    );
  }

  function toggleWishlist(product) {
    setWishlist((current) => {
      const exists = current.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return current.filter(
          (item) => item.id !== product.id
        );
      }

      return [...current, product];
    });
  }

  function removeFromWishlist(id) {
    setWishlist((current) =>
      current.filter(
        (item) => item.id !== id
      )
    );
  }

  async function logout() {
    await supabase.auth.signOut();

    setUser(null);

    setPage("home");
  }

  function handleCheckout() {
    if (!user) {
      setPage("auth");
      return;
    }

    setPage("checkout");
  }

  function goTo(pageName) {
    if (
      pageName === "add-product" &&
      !user
    ) {
      setPage("auth");
      return;
    }

    setPage(pageName);
  }

  if (loading) {
    return (
      <div className="loading">
        Loading CARRYORA
      </div>
    );
  }

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <div className="app">

      <Navbar
        currentPage={page}
        onNavigate={goTo}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        user={user}
        onLogout={logout}
      />

      <main>

        {page === "home" && (
          <Home
            onNavigate={goTo}
            onAddToCart={addToCart}
            wishlist={wishlist}
            onToggleWishlist={
              toggleWishlist
            }
          />
        )}

        {page === "shop" && (
          <Shop
            onAddToCart={addToCart}
            wishlist={wishlist}
            onToggleWishlist={
              toggleWishlist
            }
            user={user}
          />
        )}

        {page === "cart" && (
          <Cart
            cart={cart}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeFromCart}
            onCheckout={handleCheckout}
            onContinueShopping={() =>
              setPage("shop")
            }
          />
        )}

        {page === "wishlist" && (
          <Wishlist
            wishlist={wishlist}
            onRemove={removeFromWishlist}
            onAddToCart={addToCart}
          />
        )}

        {page === "auth" && (
          <Auth
            user={user}
            onSuccess={() =>
              setPage("home")
            }
          />
        )}

        {page === "add-product" && (
          <AddProduct
            user={user}
            onNavigate={goTo}
          />
        )}

        {page === "checkout" && (
          <Checkout
            cart={cart}
            user={user}
            onBack={() =>
              setPage("cart")
            }
            onComplete={() => {
              setCart([]);
              setPage("home");
            }}
          />
        )}

      </main>

      <Footer />

    </div>
  );
}

export default App;