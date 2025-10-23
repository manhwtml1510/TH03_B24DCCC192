import React from "react";
import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface PostCardProps {
  post: Post;
  onView: (post: Post) => void;
  onDelete: (id: number) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const navigate = useNavigate();

  const shortContent =
    post.content.length > 100
      ? post.content.slice(0, 100).trimEnd() + "..."
      : post.content;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow">
      <div className="h-48 w-full overflow-hidden">
        <img
          src={post.thumbnail}
          alt={post.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-gray-600 mb-1">
          <strong>Tác giả: {post.author}</strong>
        </p>
        <p className="text-xs text-gray-400 mb-3">Ngày đăng: {post.date}</p>
        <p className="text-sm text-gray-700 flex-1">{shortContent}</p>

        <div className="mt-4 flex justify-between">
          <button
            onClick={() => navigate(`/posts/${post.id}`)}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
          >
            Đọc thêm
          </button>
          <button
            onClick={() => navigate(`/posts/edit/${post.id}`)}
            className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-sm"
          >
            Sửa
          </button>
          <button
            onClick={() => {
              if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
                onDelete(post.id);
              }
            }}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};
