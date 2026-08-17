import { useEffect, useState } from "react";

import ProductCard from "../components/ProductCard";

import { supabase } from "../supabase/supabaseClient";

function Shop({
  onAddToCart,
  wishlist,
  onToggleWishlist,
  user,
}) {
  const [products, setProducts] = useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    setError("");

    const {
      data,
      error,
    } = await supabase
      .from("products")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(
        "Products Error:",
        error
      );

      setError(
        "Unable to load products."
      );

      setLoading(false);
      return;
    }

    setProducts(data || []);
    setLoading(false);
  }

  async function deleteProduct(productId) {
    if (!user) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    const { error } =
      await supabase
        .from("products")
        .delete()
        .eq("id", productId);

    if (error) {
      alert(
        error.message ||
          "Unable to delete product."
      );
      return;
    }

    setProducts((current) =>
      current.filter(
        (product) =>
          product.id !== productId
      )
    );
  }

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All" ||
        product.category ===
          category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <section className="shop-page">

      <div className="shop-heading">

        <div>
          <span className="section-number">
            CARRYORA COLLECTION
          </span>

          <h1>
            All Bags
          </h1>
        </div>

        <p>
          Explore our complete selection of
          refined handbags, totes,
          crossbodies and evening pieces.
        </p>

      </div>

      <div className="filter-area">

        <div className="search-box">
          <input
            type="text"
            placeholder="Search bags..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="filter-buttons">

          {[
            "All",
            "Shoulder Bag",
            "Mini Bag",
            "Tote Bag",
            "Crossbody",
            "Handbag",
            "Clutch",
          ].map((item) => (
            <button
              key={item}
              className={`filter-button ${
                category === item
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setCategory(item)
              }
            >
              {item}
            </button>
          ))}

        </div>

      </div>

      {loading && (
        <div className="loading">
          Loading CARRYORA collection...
        </div>
      )}

      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      {!loading &&
        filteredProducts.length === 0 && (
          <div className="empty-state">
            <h2>
              No products found.
            </h2>

            <p>
              Try another search or category.
            </p>
          </div>
        )}

      <div className="product-grid">

        {filteredProducts.map(
          (product) => (
            <div
              className="product-wrapper"
              key={product.id}
            >

              <ProductCard
                product={product}
                onAddToCart={
                  onAddToCart
                }
                isWishlisted={wishlist.some(
                  (item) =>
                    item.id ===
                    product.id
                )}
                onToggleWishlist={
                  onToggleWishlist
                }
              />

              {user &&
                product.created_by ===
                  user.id && (
                  <button
                    className="delete-product-button"
                    onClick={() =>
                      deleteProduct(
                        product.id
                      )
                    }
                  >
                    Delete My Product
                  </button>
                )}

            </div>
          )
        )}

      </div>

    </section>
  );
}

export default Shop;