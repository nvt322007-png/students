import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);

  console.log("Render App");

  function handleAddPost(newPostData) {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newPost = {
      id: Date.now(),
      author: newPostData.author,
      topic: newPostData.topic,
      time: formattedTime,
      content: newPostData.content,
      likes: 0,
      liked: false,
    };

    // Thêm bài viết mới lên đầu danh sách theo nguyên tắc bất biến
    setPosts((prev) => [newPost, ...prev]);
  }

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              likes: Math.max(0, post.likes + (post.liked ? -1 : 1)),
              liked: !post.liked,
            }
          : post
      )
    );
  }

  function handleDelete(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header />
      <main className="page">
        <CreatePostForm onAddPost={handleAddPost} />

        <button
          className="toggle-feed"
          onClick={() => setShowFeed((prev) => !prev)}
        >
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>

        {showFeed && (
          <NewsFeed
            posts={posts}
            onLike={handleLike}
            onDelete={handleDelete}
          />
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
