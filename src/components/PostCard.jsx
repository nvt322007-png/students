function PostCard({ post, onLike, onDelete }) {
  console.log("Render PostCard:", post.id);

  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="author">
          <div className="avatar" aria-hidden="true">
            {post.author.trim().charAt(0).toUpperCase()}
          </div>
          <div className="author-details">
            <strong>{post.author}</strong>
            <span>{post.time}</span>
          </div>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
      </div>
      <p className="post-content">{post.content}</p>
      <div className="post-actions">
        <span className="like-count">{post.likes} lượt thích</span>
        <div className="post-action-buttons">
          <button
            className={`like-button${post.liked ? " is-liked" : ""}`}
            type="button"
            aria-pressed={Boolean(post.liked)}
            onClick={() => onLike(post.id)}
          >
            <span aria-hidden="true">{post.liked ? "♥" : "♡"}</span>
            {post.liked ? "Bỏ thích" : "Thích"}
          </button>
          <button
            className="delete-button"
            type="button"
            aria-label={`Xóa bài viết của ${post.author}`}
            onClick={() => onDelete(post.id)}
          >
            Xóa
          </button>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
