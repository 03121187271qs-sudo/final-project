import ProductCard from "./ProductCard";

function ProductGrid({
  products,
  onAddToCart,
  onWishlist,
  wishlist,
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onWishlist={onWishlist}
          isWishlisted={wishlist?.some(
            (item) => item.id === product.id
          )}
        />
      ))}
    </div>
  );
}

export default ProductGrid;