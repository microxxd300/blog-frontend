import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../lib/api.js";

export default function NewPostPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", body: "", status: "published" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const post = await createPost(form);
      navigate(`/posts/${post.id}`);
    } catch (err) {
      setError(err.message || "Could not save the post.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="editor">
      <h1 className="form-page__title">New post</h1>

      <form className="form" onSubmit={handleSubmit}>
        {error && <div className="form__error">{error}</div>}

        <label className="field">
          <span className="field__label">Title</span>
          <input className="field__input" value={form.title} onChange={update("title")} required />
        </label>

        <label className="field">
          <span className="field__label">Body</span>
          <textarea
            className="field__input field__textarea"
            rows={14}
            value={form.body}
            onChange={update("body")}
            required
          />
        </label>

        <label className="field">
          <span className="field__label">Status</span>
          <select className="field__input" value={form.status} onChange={update("status")}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </label>

        <div className="form__actions">
          <button type="button" className="btn" onClick={() => navigate(-1)}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? "Saving…" : "Publish"}
          </button>
        </div>
      </form>
    </div>
  );
}
