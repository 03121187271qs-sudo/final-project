function ProductCard({
  product,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) {
  return (
    <article className="product-card">

      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
        />

        <button
          className="wishlist-button"
          onClick={() =>
            onToggleWishlist(product)
          }
          aria-label="Wishlist"
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

      </div>

      <div className="product-info">

        <span>{product.category}</span>

        <h2>{product.name}</h2>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <div className="product-actions">

          <button
            className="add-to-cart"
            onClick={() =>
              onAddToCart(product)
            }
          >
            Add to Bag
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;