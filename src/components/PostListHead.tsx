import React from "react";

interface PostListHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onAddPost: () => void;
  total: number;
}

const PostListHeader: React.FC<PostListHeaderProps> = ({
  search,
  onSearchChange,
  onAddPost,
  total,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
      <h2 className="text-2xl font-bold">Tổng số bài viết: ({total})</h2>

      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Tìm theo tiêu đề..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="border rounded-md px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button
          onClick={onAddPost}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
        >
          + Thêm bài viết
        </button>
      </div>
    </div>
  );
};

export default PostListHeader;
