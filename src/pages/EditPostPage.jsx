import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPost, updatePost, deletePost } from "../lib/api.js";

export default function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: "", body: "", status: "published" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getPost(id)
      .then((post) => setForm({ title: post.title, body: post.body, status: post.status }))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await updatePost(id, form);
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.message || "Could not save changes.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this post? This can’t be undone.")) return;
    try {
      await deletePost(id);
      navigate("/");
    } catch (err) {
      setError(err.message || "Could not delete the post.");
    }
  }

  if (loading) {
    return <p className="state__text" style={{ textAlign: "center", padding: "3rem 0" }}>Loading…</p>;
  }

  return (
    <div className="editor">
      <h1 className="form-page__title">Edit post</h1>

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

        <div className="form__actions form__actions--split">
          <button type="button" className="btn btn--danger" onClick={handleDelete}>
            Delete
          </button>
          <div className="form__actions">
            <button type="button" className="btn" onClick={() => navigate(`/posts/${id}`)}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
