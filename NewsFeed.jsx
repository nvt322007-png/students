import PostCard from "./PostCard";
function NewsFeed({ posts, onLike }) {
  return (
    <section className="feed">
      {posts.map(post => <PostCard key={post.id} post={post} onLike={onLike} />)}
    </section>
  );
}
export default NewsFeed;