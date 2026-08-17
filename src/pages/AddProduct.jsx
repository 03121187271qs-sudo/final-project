import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";

function AddProduct({ user, onSuccess }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Shoulder Bag");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!user) {
      setError("You must be logged in to add a product.");
      return;
    }

    if (!name.trim() || !price || !image.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(price) <= 0) {
      setError("Price must be greater than 0.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("products")
        .insert([
          {
            name: name.trim(),
            price: Number(price),
            category,
            image: image.trim(),
            description: description.trim(),
            user_id: user.id,
          },
        ]);

      if (error) {
        throw error;
      }

      setSuccess("Product added successfully!");

      setName("");
      setPrice("");
      setCategory("Shoulder Bag");
      setImage("");
      setDescription("");

      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 1000);
      }
    } catch (err) {
      console.error("Add Product Error:", err);

      setError(
        err?.message ||
          "Unable to add product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return (
      <section className="add-product-page">
        <div className="add-product-container">
          <div className="add-product-card">
            <span className="section-number">
              CARRYORA MEMBERS
            </span>

            <h1>Login required.</h1>

            <p>
              Only logged-in CARRYORA members can add
              products.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="add-product-page">
      <div className="add-product-container">

        <div className="add-product-intro">
          <span className="section-number">
            SELL WITH CARRYORA
          </span>

          <h1>
            Add your
            <br />
            <em>product.</em>
          </h1>

          <p>
            Share your beautiful pieces with the
            CARRYORA community.
          </p>

          <div className="seller-note">
            <span>01</span>
            <p>
              Your product will be connected to
              your account.
            </p>
          </div>

          <div className="seller-note">
            <span>02</span>
            <p>
              Make sure your product information
              is accurate.
            </p>
          </div>

          <div className="seller-note">
            <span>03</span>
            <p>
              Use a clear image for the best
              presentation.
            </p>
          </div>
        </div>

        <div className="add-product-card">

          <div className="add-product-heading">
            <span className="section-number">
              NEW PRODUCT
            </span>

            <h2>
              Product details.
            </h2>

            <p>
              Add the information about your
              product below.
            </p>
          </div>

          {error && (
            <div className="product-error">
              {error}
            </div>
          )}

          {success && (
            <div className="product-success">
              {success}
            </div>
          )}

          <form
            className="add-product-form"
            onSubmit={handleSubmit}
          >

            <label>
              Product name

              <input
                type="text"
                placeholder="Example: Aurora Leather Bag"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
              />
            </label>

            <label>
              Price

              <input
                type="number"
                placeholder="129"
                min="1"
                step="0.01"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value)
                }
                required
              />
            </label>

            <label>
              Category

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                <option value="Shoulder Bag">
                  Shoulder Bag
                </option>

                <option value="Mini Bag">
                  Mini Bag
                </option>

                <option value="Tote Bag">
                  Tote Bag
                </option>

                <option value="Crossbody">
                  Crossbody
                </option>

                <option value="Handbag">
                  Handbag
                </option>

                <option value="Clutch">
                  Clutch
                </option>
              </select>
            </label>

            <label>
              Image URL

              <input
                type="url"
                placeholder="https://example.com/bag.jpg"
                value={image}
                onChange={(e) =>
                  setImage(e.target.value)
                }
                required
              />
            </label>

            <label>
              Description

              <textarea
                placeholder="Describe your product..."
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                rows="5"
              />
            </label>

            {image && (
              <div className="product-preview">
                <span>PREVIEW</span>

                <img
                  src={image}
                  alt={name || "Product preview"}
                  onError={(e) => {
                    e.currentTarget.style.display =
                      "none";
                  }}
                />
              </div>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Adding product..."
                : "Add Product"}

              {!loading && <span>→</span>}
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default AddProduct;