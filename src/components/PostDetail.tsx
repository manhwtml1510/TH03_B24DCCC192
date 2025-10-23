import { useParams, useNavigate } from "react-router-dom";
import { Post } from "../types/Post";

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

export const PostDetail: React.FC<PostDetailProps> = ({ posts, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết!</p>;

  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <img src={post.thumbnail} alt={post.title} />
      <p><strong>Tác giả:</strong> {post.author}</p>
      <p><em>Ngày đăng: {post.date}</em></p>
      <p><strong>Thể loại:</strong> {post.category}</p>
      <p>{post.content}</p>
      <div className="detail-actions">
        <button onClick={() => navigate("/")}>Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button onClick={() => onDelete(post.id)}>Xóa bài viết</button>
      </div>
    </div>
  );
};
