import Hero from "../components/Hero";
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
];

function Home({
  onNavigate,
  onAddToCart,
  wishlist,
  onToggleWishlist,
}) {
  return (
    <div className="home-page">

      <Hero
        onShop={() => onNavigate("shop")}
      />

      <section className="featured-section">

        <div className="home-section-heading">

          <span className="section-number">
            SIGNATURE PIECES
          </span>

          <h2>
            Selected
            <br />
            essentials.
          </h2>

          <p>
            A carefully selected edit of
            timeless silhouettes designed to
            elevate everyday style.
          </p>

        </div>

        <div className="featured-grid">

          {products.map((product) => (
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

    </div>
  );
}

export default Home;