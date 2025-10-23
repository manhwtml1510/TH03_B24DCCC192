import React, { useMemo, useState } from "react";
import { Post } from "../types/Post";
import { PostCard } from "./PostCard";
import PostListHeader from "./PostListHead";

interface PostListProps {
  posts: Post[];
  onView: (post: Post) => void;
  onDelete: (id: number) => void;
  onNavigate: (view: "form" | "list") => void;
}

const PostList: React.FC<PostListProps> = ({
  posts,
  onView,
  onDelete,
  onNavigate,
}) => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) => p.title.toLowerCase().includes(q));
  }, [search, posts]);

  return (
    <section>
      <PostListHeader
        search={search}
        onSearchChange={setSearch}
        onAddPost={() => onNavigate("form")}
        total={posts.length}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <p className="text-gray-600">Không tìm thấy bài viết.</p>
        ) : (
          filtered.map((post) => (
            <PostCard key={post.id} post={post} onView={onView} onDelete={onDelete} />
          ))
        )}
      </div>
    </section>
  );
};

export default PostList;
