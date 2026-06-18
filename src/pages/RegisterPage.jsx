import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const hintFor = (key) => {
    const v = fieldErrors?.[key];
    return Array.isArray(v) ? v[0] : v || null;
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setFieldErrors(null);

    if (form.password !== form.confirm) {
      setError("Passwords don’t match.");
      return;
    }

    setSubmitting(true);
    try {
      await register({ username: form.username, password: form.password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Could not create account.");
      setFieldErrors(err.fieldErrors || null);
    } finally {
      setSubmitting(false);
    }
  }

  const inputType = showPassword ? "text" : "password";

  return (
    <div className="form-page">
      <h1 className="form-page__title">Create your account</h1>
      <p className="form-page__subtitle">Join and start publishing your own posts.</p>

      <form className="form" onSubmit={handleSubmit}>
        {error && <div className="form__error">{error}</div>}

        <label className="field">
          <span className="field__label">Username</span>
          <input
            className="field__input"
            value={form.username}
            onChange={update("username")}
            autoComplete="username"
            required
          />
          {hintFor("username") && <span className="field__hint">{hintFor("username")}</span>}
        </label>

        <label className="field">
          <span className="field__label">Password</span>
          <div className="field__password">
            <input
              type={inputType}
              className="field__input"
              value={form.password}
              onChange={update("password")}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="field__toggle"
              onClick={() => setShowPassword((s) => !s)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {hintFor("password") && <span className="field__hint">{hintFor("password")}</span>}
        </label>

        <label className="field">
          <span className="field__label">Confirm password</span>
          <input
            type={inputType}
            className="field__input"
            value={form.confirm}
            onChange={update("confirm")}
            autoComplete="new-password"
            required
          />
        </label>

        <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
          {submitting ? "Creating…" : "Create account"}
        </button>
      </form>

      <p className="form-page__alt">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}
