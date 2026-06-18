import { Link } from "react-router-dom";
import { formatDate, excerpt } from "../lib/format.js";
import StatusBadge from "./StatusBadge.jsx";

export default function PostListItem({ post }) {
  return (
    <Link to={`/posts/${post.id}`} className="post-item">
      <h2 className="post-item__title">{post.title}</h2>

      <p className="post-item__meta">
        <span>{formatDate(post.created_at)}</span>
        <span className="dot" aria-hidden="true">·</span>
        <span>{post.author}</span>
        {post.status !== "published" && <StatusBadge status={post.status} />}
      </p>

      {post.body && <p className="post-item__excerpt">{excerpt(post.body)}</p>}
    </Link>
  );
}
