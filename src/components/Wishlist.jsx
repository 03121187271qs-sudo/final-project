import React from "react";

function Wishlist({
  wishlist,
  onRemove,
  onAddToCart,
}) {
  return (
    <section className="wishlist-page">

      {/* ---------- HEADER ---------- */}
      <div className="wishlist-heading">
        <span className="section-number">
          Your Selection
        </span>

        <h1>
          My <em>Wishlist</em>
        </h1>

        <p>
          Pieces you love, saved for when the moment feels right.
        </p>
      </div>

      {/* ---------- EMPTY WISHLIST ---------- */}
      {wishlist.length === 0 ? (
        <div className="empty-cart">

          <div className="empty-cart-icon">
            ♡
          </div>

          <h2>
            Your wishlist is empty
          </h2>

          <p>
            Save the pieces you love and find them here later.
          </p>

        </div>
      ) : (

        /* ---------- WISHLIST GRID ---------- */
        <div className="wishlist-grid">

          {wishlist.map((product) => (

            <article
              className="wishlist-card"
              key={product.id}
            >

              {/* IMAGE */}
              <div className="wishlist-card-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

                {/* REMOVE BUTTON */}
                <button
                  className="wishlist-remove"
                  onClick={() => onRemove(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                >
                  ×
                </button>

              </div>

              {/* INFO */}
              <div className="wishlist-info">

                <span>
                  {product.category || "CARRYORA COLLECTION"}
                </span>

                <h2>
                  {product.name}
                </h2>

                <div className="wishlist-price">
                  Rs. {Number(product.price).toLocaleString()}
                </div>

                {/* ACTIONS */}
                <div className="product-actions">

                  <button
                    className="add-to-cart"
                    onClick={() => onAddToCart(product)}
                  >
                    Add to Cart
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

      )}

    </section>
  );
}

export default Wishlist;