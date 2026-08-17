import { useState } from "react";

import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Noir Shoulder Bag",
    price: 129,
    category: "Shoulder Bag",
    image:
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Luna Mini Bag",
    price: 99,
    category: "Mini Bag",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Élan Tote",
    price: 159,
    category: "Tote Bag",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Sienna Crossbody",
    price: 119,
    category: "Crossbody",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    name: "Muse Handbag",
    price: 179,
    category: "Handbag",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    name: "Aster Clutch",
    price: 89,
    category: "Clutch",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85",
  },
];

function Shop({
  onAddToCart,
  wishlist,
  onToggleWishlist,
}) {
  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState("All");

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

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
            CAARYORA COLECTION
          </span>

          <h1>All Bags</h1>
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

      <div className="product-grid">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            isWishlisted={wishlist.some(
              (item) =>
                item.id === product.id
            )}
            onToggleWishlist={
              onToggleWishlist
            }
          />
        ))}

      </div>

    </section>
  );
}

export default Shop;