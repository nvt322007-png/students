function PostCard({ post, onLike }) {
  const initials = post.author.split(" ").slice(-2).map(name => name[0]).join("");
  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="author">
          <div className="avatar" aria-hidden="true">{initials}</div>
          <div>
            <strong>{post.author}</strong>
            <span>Hôm nay · {post.time}</span>
          </div>
        </div>
      </div>
      <p className="post-content">{post.content}</p>
      <div className="post-actions">
        <span>{post.likes} lượt thích</span>
        <button
          className={post.liked ? "like-button liked" : "like-button"}
          onClick={() => onLike(post.id)}
          aria-pressed={Boolean(post.liked)}
        >
          <span aria-hidden="true">{post.liked ? "♥" : "♡"}</span>
          {post.liked ? "Đã thích" : "Thích"}
        </button>
      </div>
    </article>
  );
}
export default PostCard;