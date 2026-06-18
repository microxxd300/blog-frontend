import { useEffect, useState } from "react";
import { getPosts } from "../lib/api.js";
import PostListItem from "../components/PostListItem.jsx";
import Pagination from "../components/Pagination.jsx";
import { PostListSkeleton, EmptyState, ErrorState } from "../components/states.jsx";

const FILTERS = [
  { label: "All", value: "" },
  { label: "Published", value: "published" },
  { label: "Drafts", value: "draft" },
];

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState(""); // debounced value actually sent to the API
  const [status, setStatus] = useState("");
  const [status_, setStatus_] = useState("loading"); // loading | ready | error
  const [error, setError] = useState(null);

  // Debounce the search box so we don't hit the API on every keystroke.
  useEffect(() => {
    const id = setTimeout(() => {
      setQuery(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(id);
  }, [search]);

  useEffect(() => {
    let active = true;
    setStatus_("loading");

    getPosts({ page, search: query, status })
      .then((data) => {
        if (!active) return;
        setPosts(data.results || []);
        setPagination(data.pagination || null);
        setStatus_("ready");
      })
      .catch((err) => {
        if (!active) return;
        setError(err);
        setStatus_("error");
      });

    return () => {
      active = false;
    };
  }, [page, query, status]);

  return (
    <>
      <div className="toolbar">
        <input
          className="search"
          type="search"
          placeholder="Search posts…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search posts"
        />
        <div className="filters">
          {FILTERS.map((f) => (
            <button
              type="button"
              key={f.value}
              className={`filter ${status === f.value ? "is-active" : ""}`}
              onClick={() => {
                setStatus(f.value);
                setPage(1);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {status_ === "loading" && <PostListSkeleton />}
      {status_ === "error" && <ErrorState error={error} />}
      {status_ === "ready" && posts.length === 0 && <EmptyState query={query} />}
      {status_ === "ready" && posts.length > 0 && (
        <>
          <div className="post-list">
            {posts.map((post) => (
              <PostListItem key={post.id} post={post} />
            ))}
          </div>
          <Pagination pagination={pagination} onPageChange={setPage} />
        </>
      )}
    </>
  );
}
