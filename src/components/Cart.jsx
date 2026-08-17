function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
  onContinueShopping,
}) {
  const subtotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price) *
        item.quantity,
    0
  );

  const shipping =
    subtotal >= 100 || subtotal === 0
      ? 0
      : 10;

  const total =
    subtotal + shipping;

  return (
    <section className="cart-page">

      <div className="cart-header">

        <span className="section-number">
          YOUR SELECTION
        </span>

        <h1>Your Bag</h1>

        <p>
          {cart.length === 0
            ? "Your bag is waiting."
            : `${cart.length} item${
                cart.length === 1
                  ? ""
                  : "s"
              } selected`}
        </p>

      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">

          <div className="empty-cart-icon">
            ♡
          </div>

          <h2>
            Your bag is empty.
          </h2>

          <p>
            Discover something beautiful
            from the CARRYORA collection.
          </p>

          <button
            className="primary-button"
            onClick={onContinueShopping}
          >
            Explore Collection
            <span>→</span>
          </button>

        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">

            {cart.map((item) => (
              <article
                className="cart-item"
                key={item.id}
              >

                <div className="cart-item-image">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                </div>

                <div className="cart-item-info">

                  <span>
                    {item.category}
                  </span>

                  <h2>
                    {item.name}
                  </h2>

                  <strong>
                    $
                    {Number(
                      item.price
                    ).toFixed(2)}
                  </strong>

                  <div className="quantity-control">

                    <button
                      onClick={() =>
                        onDecrease(
                          item.id
                        )
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        onIncrease(
                          item.id
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                </div>

                <div className="cart-item-right">

                  <strong>
                    $
                    {(
                      Number(
                        item.price
                      ) *
                      item.quantity
                    ).toFixed(2)}
                  </strong>

                  <button
                    className="remove-item"
                    onClick={() =>
                      onRemove(
                        item.id
                      )
                    }
                  >
                    Remove
                  </button>

                </div>

              </article>
            ))}

          </div>

          <aside className="cart-summary">

            <span className="section-number">
              ORDER SUMMARY
            </span>

            <h2>Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>

              <strong>
                ${subtotal.toFixed(2)}
              </strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>

              <strong>
                {shipping === 0
                  ? "FREE"
                  : `$${shipping.toFixed(
                      2
                    )}`}
              </strong>
            </div>

            <div className="summary-line" />

            <div className="summary-total">

              <span>Total</span>

              <strong>
                ${total.toFixed(2)}
              </strong>

            </div>

            <button
              className="checkout-button"
              onClick={onCheckout}
            >
              Proceed to Checkout
              <span>→</span>
            </button>

            <p className="free-shipping">
              Free shipping on orders
              over $100
            </p>

          </aside>

        </div>
      )}

    </section>
  );
}

export default Cart;