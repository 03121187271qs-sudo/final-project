import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";

function Checkout({
  cart,
  user,
  onBack,
  onComplete,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const shipping = subtotal >= 100 ? 0 : 10;
  const total = subtotal + shipping;

  async function placeOrder(e) {
    e.preventDefault();

    setError("");

    if (!user) {
      setError("Please sign in before placing your order.");
      return;
    }

    if (!user.email) {
      setError("Your account does not have an email address.");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!name.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setError("Please fill in all delivery details.");
      return;
    }

    setLoading(true);

    try {
      // 1. Create the main order
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert([
          {
            user_id: user.id,
            customer_email: user.email,
            customer_name: name.trim(),
            phone: phone.trim(),
            address: address.trim(),
            city: city.trim(),
            total: total,
            status: "pending",
          },
        ])
        .select()
        .single();

      if (orderError) {
        throw orderError;
      }

      // 2. Create order items
      const orderItems = cart.map((item) => ({
        order_id: order.id,
        product_name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) {
        throw itemsError;
      }

      // 3. Success
      alert("Order placed successfully!");

      onComplete();
    } catch (err) {
      console.error("Checkout error:", err);

      setError(
        err.message || "Unable to place order."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="checkout-page">
      <div className="checkout-heading">
        <button
          className="back-button"
          onClick={onBack}
          type="button"
        >
          ← Back to Bag
        </button>

        <span className="section-number">
          FINAL STEP
        </span>

        <h1>Checkout</h1>
      </div>

      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={placeOrder}
        >
          <div className="checkout-section">
            <span>01</span>

            <div>
              <h2>Delivery details</h2>

              <p>
                Where should we deliver
                your order?
              </p>
            </div>
          </div>

          <label>
            Full name

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            Phone

            <input
              type="tel"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              placeholder="Enter your phone number"
              required
            />
          </label>

          <label>
            Address

            <textarea
              rows="4"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              placeholder="Enter your delivery address"
              required
            />
          </label>

          <label>
            City

            <input
              type="text"
              value={city}
              onChange={(e) =>
                setCity(e.target.value)
              }
              placeholder="Enter your city"
              required
            />
          </label>

          <div className="payment-method">
            <div>
              <span>02</span>

              <div>
                <h2>Payment</h2>

                <p>
                  Currently available:
                  Cash on Delivery.
                </p>
              </div>
            </div>

            <div className="cod-box">
              <strong>COD</strong>

              <span>
                Cash on Delivery
              </span>
            </div>
          </div>

          {error && (
            <div className="checkout-error">
              {error}
            </div>
          )}

          <button
            className="place-order-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Placing Order..."
              : "Place Order"}
          </button>
        </form>

        <aside className="checkout-summary">
          <span className="section-number">
            YOUR ORDER
          </span>

          <h2>Summary</h2>

          <div className="checkout-products">
            {cart.map((item) => (
              <div
                className="checkout-product"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <h3>{item.name}</h3>

                  <span>
                    Qty: {item.quantity}
                  </span>
                </div>

                <strong>
                  $
                  {(
                    Number(item.price) *
                    item.quantity
                  ).toFixed(2)}
                </strong>
              </div>
            ))}
          </div>

          <div
            className="summary-line"
            style={{
              marginTop: "25px",
            }}
          />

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
                : `$${shipping.toFixed(2)}`}
            </strong>
          </div>

          <div className="summary-total">
            <span>Total</span>

            <strong>
              ${total.toFixed(2)}
            </strong>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;