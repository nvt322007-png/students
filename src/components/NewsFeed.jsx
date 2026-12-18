import PostCard from "./PostCard";
function NewsFeed({ posts, onLike, onDelete }) {
  return (
    <section className="feed">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
export default NewsFeed;
