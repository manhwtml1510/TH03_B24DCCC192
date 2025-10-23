import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Navbar } from "./components/Navbar";
import PostList from "./components/PostList";
import { PostForm } from "./components/PostForm";
import { PostDetail } from "./components/PostDetail";
import { samplePosts } from "./write/Write";
import { Post } from "./types/Post";

export const App = () => {
  const [posts, setPosts] = useState<Post[]>(samplePosts);
  const navigate = useNavigate();

  const addPost = (newPost: Post) => {
    setPosts([...posts, newPost]);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  const updatePost = (updated: Post) => {
    setPosts(posts.map((p) => (p.id === updated.id ? updated : p)));
    alert("Cập nhật thành công!");
    navigate(`/posts/${updated.id}`);
  };

  const deletePost = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  const handleView = (post: Post) => {
    navigate(`/posts/${post.id}`);
  };

  const handleNavigate = (view: "form" | "list") => {
    if (view === "form") navigate("/create");
    else navigate("/");
  };

  return (
    <div>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <PostList
              posts={posts}
              onView={handleView}
              onDelete={deletePost}
              onNavigate={handleNavigate}
            />
          }
        />
        <Route path="/create" element={<PostForm posts={posts} onSubmit={addPost}/>} />
        <Route
          path="/posts/:id"
          element={<PostDetail posts={posts} onDelete={deletePost} />}
        />
        <Route
          path="/posts/edit/:id"
          element={<PostForm posts={posts} onSubmit = {updatePost}/>}
        />
      </Routes>
    </div>
  );
};

export default App;
