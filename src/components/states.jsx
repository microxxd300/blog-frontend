// Loading skeletons + empty/error states. Keeping these honest (real loading and
// error feedback) is what separates a finished UI from a demo.

export function PostListSkeleton() {
  return (
    <div className="post-list" aria-hidden="true">
      {Array.from({ length: 4 }).map((_, i) => (
        <div className="post-item" key={i}>
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--meta" />
          <div className="skeleton skeleton--text" />
          <div className="skeleton skeleton--text is-short" />
        </div>
      ))}
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="skeleton" style={{ height: "2.4rem", width: "85%", marginBottom: "1rem" }} />
      <div className="skeleton" style={{ height: "0.9rem", width: "40%", marginBottom: "2.5rem" }} />
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          className="skeleton"
          key={i}
          style={{ height: "1rem", width: i % 3 === 2 ? "55%" : "100%", marginBottom: "0.7rem" }}
        />
      ))}
    </div>
  );
}

export function EmptyState({ query }) {
  return (
    <div className="state">
      <h2 className="state__title">No posts found</h2>
      <p className="state__text">
        {query ? `Nothing matched “${query}”.` : "There’s nothing here yet."}
      </p>
    </div>
  );
}

export function ErrorState({ error }) {
  return (
    <div className="state">
      <h2 className="state__title">Something went wrong</h2>
      <p className="state__text">{error?.message || "Couldn’t load posts."}</p>
      <p className="state__hint">Check that the API is running and reachable.</p>
    </div>
  );
}
