import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";

function Auth({ user, onSuccess }) {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      // =====================================
      // LOGIN
      // =====================================

      if (isLogin) {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password: password,
          });

        if (error) {
          throw error;
        }

        if (!data?.user) {
          throw new Error("Unable to log in.");
        }

        setSuccess("Welcome back to CARRYORA.");

        if (onSuccess) {
          onSuccess();
        }

        return;
      }

      // =====================================
      // SIGN UP
      // =====================================

      const { data, error } =
        await supabase.auth.signUp({
          email: cleanEmail,
          password: password,
        });

      if (error) {
        throw error;
      }

      // =====================================
      // EMAIL CONFIRMATION OFF
      // =====================================

      if (data?.session) {
        setSuccess(
          "Your CARRYORA account has been created!"
        );

        if (onSuccess) {
          onSuccess();
        }

        return;
      }

      // =====================================
      // EMAIL CONFIRMATION ON
      // =====================================

      setSuccess(
        "Account created! Please check your email to confirm your account."
      );

      setIsLogin(true);

    } catch (err) {
      console.error("Supabase Auth Error:", err);

      const message =
        err?.message?.toLowerCase() || "";

      // Rate limit
      if (
        message.includes("rate limit") ||
        message.includes("rate_limit")
      ) {
        setError(
          "Email rate limit exceeded. Please wait before trying signup again."
        );

      // Wrong password / email
      } else if (
        message.includes(
          "invalid login credentials"
        )
      ) {
        setError(
          "Incorrect email or password."
        );

      // Already registered
      } else if (
        message.includes(
          "user already registered"
        )
      ) {
        setError(
          "This email is already registered. Please sign in."
        );

      // Weak password
      } else if (
        message.includes("password")
      ) {
        setError(
          err.message ||
            "Your password does not meet the requirements."
        );

      // Everything else
      } else {
        setError(
          err.message ||
            "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  // =====================================
  // ALREADY LOGGED IN
  // =====================================

  if (user) {
    return (
      <section className="auth-page">

        <div className="auth-container">

          <div className="auth-brand">

            <span className="section-number">
              WELCOME BACK
            </span>

            <h1>
              Welcome to
              <br />
              <em>CARRYORA.</em>
            </h1>

            <p>
              Your account is ready.
              Continue shopping our
              collection.
            </p>

          </div>

          <div className="auth-card">

            <div className="auth-heading">

              <span className="section-number">
                ACCOUNT
              </span>

              <h2>
                You're signed in.
              </h2>

              <p>
                You can continue shopping
                or proceed to checkout.
              </p>

            </div>

            <button
              className="auth-submit"
              type="button"
              onClick={() => {
                if (onSuccess) {
                  onSuccess();
                }
              }}
            >
              Continue Shopping
              <span>→</span>
            </button>

          </div>

        </div>

      </section>
    );
  }

  // =====================================
  // AUTH PAGE
  // =====================================

  return (
    <section className="auth-page">

      <div className="auth-container">

        {/* LEFT SIDE */}

        <div className="auth-brand">

          <span className="section-number">
            CARRYORA MEMBERS
          </span>

          <h1>
            Luxury
            <br />
            <em>begins here.</em>
          </h1>

          <p>
            Create your CARRYORA account
            and enjoy a seamless shopping
            experience.
          </p>

          <div className="auth-benefits">

            <div>
              <span>01</span>
              <p>Faster checkout</p>
            </div>

            <div>
              <span>02</span>
              <p>Save your favorite bags</p>
            </div>

            <div>
              <span>03</span>
              <p>Track your orders</p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="auth-card">

          <div className="auth-heading">

            <span className="section-number">
              {isLogin
                ? "WELCOME BACK"
                : "JOIN CARRYORA"}
            </span>

            <h2>
              {isLogin
                ? "Sign in."
                : "Create account."}
            </h2>

            <p>
              {isLogin
                ? "Enter your details to continue."
                : "Create your account in seconds."}
            </p>

          </div>

          {/* ERROR */}

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          {/* SUCCESS */}

          {success && (
            <div className="auth-success">
              {success}
            </div>
          )}

          {/* FORM */}

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}

            <label>
              Email address

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                autoComplete="email"
                required
              />
            </label>

            {/* PASSWORD */}

            <label>
              Password

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                autoComplete={
                  isLogin
                    ? "current-password"
                    : "new-password"
                }
                minLength={6}
                required
              />
            </label>

            {/* SUBMIT */}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isLogin
                ? "Sign In"
                : "Create Account"}

              {!loading && (
                <span>→</span>
              )}
            </button>

          </form>

          {/* SWITCH LOGIN / SIGNUP */}

          <div className="auth-switch">

            <span>
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}
            </span>

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setSuccess("");
              }}
            >
              {isLogin
                ? "Create one"
                : "Sign in"}
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Auth;