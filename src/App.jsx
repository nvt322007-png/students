import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import "./App.css";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);

  function handleLike(id) {
    setPosts(prev => prev.map(post => {
      if (post.id !== id) return post;
      const liked = !post.liked;
      return { ...post, liked, likes: post.likes + (liked ? 1 : -1) };
    }));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header />
      <main className="page">
        <div className="feed-toolbar">
          <div>
            <span className="section-label">Không gian lớp học</span>
            <h2>Bảng tin mới nhất</h2>
          </div>
          <button className="toggle-feed" onClick={() => setShowFeed(prev => !prev)}>
            <span className="toggle-dot" aria-hidden="true" />
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>
        {showFeed && <NewsFeed posts={posts} onLike={handleLike} />}
      </main>
      <Footer />
    </>
  );
}
export default App;