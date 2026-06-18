import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPost } from "../lib/api.js";
import { formatDate } from "../lib/format.js";
import StatusBadge from "../components/StatusBadge.jsx";
import { ArticleSkeleton } from "../components/states.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function PostPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [state, setState] = useState("loading"); // loading | ready | error
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setState("loading");
    window.scrollTo({ top: 0 });

    getPost(id)
      .then((data) => {
        if (!active) return;
        setPost(data);
        setState("ready");
      })
      .catch((err) => {
        if (!active) return;
        setError(err);
        setState("error");
      });

    return () => {
      active = false;
    };
  }, [id]);

  const isAuthor = user && post && post.author === user.username;

  return (
    <article className="article">
      <Link to="/" className="back-link">
        ← All posts
      </Link>

      {state === "loading" && <ArticleSkeleton />}

      {state === "error" && (
        <div className="state">
          <h1 className="state__title">Post not found</h1>
          <p className="state__text">{error?.message}</p>
        </div>
      )}

      {state === "ready" && post && (
        <>
          <header className="article__header">
            <h1 className="article__title">{post.title}</h1>
            <p className="article__meta">
              <span>{formatDate(post.created_at)}</span>
              <span className="dot" aria-hidden="true">·</span>
              <span>{post.author}</span>
              {post.status !== "published" && <StatusBadge status={post.status} />}
              {isAuthor && (
                <Link to={`/posts/${post.id}/edit`} className="article__edit">
                  Edit
                </Link>
              )}
            </p>
          </header>

          <div className="article__body">
            {post.body
              ? post.body
                  .split(/\n{2,}|\n/)
                  .map((para) => para.trim())
                  .filter(Boolean)
                  .map((para, i) => <p key={i}>{para}</p>)
              : null}
          </div>
        </>
      )}
    </article>
  );
}
