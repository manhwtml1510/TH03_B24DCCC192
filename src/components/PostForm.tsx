import React, { useEffect, useState } from "react";
import { Post } from "../types/Post";
import { useNavigate, useParams } from "react-router-dom";
import "../css/Postform.css";

interface PostFormProps {
  onSubmit: (post: Post) => void;
  posts: Post[];
}

export const PostForm: React.FC<PostFormProps> = ({ onSubmit, posts }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const editing = Boolean(id);

  const existingPost = posts.find((p) => p.id === Number(id));

  const [form, setForm] = useState<Post>(
    existingPost || {
      id: Date.now(),
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Khác",
      date: new Date().toLocaleDateString(),
    }
  );

  useEffect(() => {
    if (existingPost) setForm(existingPost);
  }, [existingPost]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.title.trim().length < 10)
      return alert("Tiêu đề phải có ít nhất 10 ký tự!");
    if (form.author.trim().length < 3)
      return alert("Tên tác giả phải có ít nhất 3 ký tự!");
    if (form.content.trim().length < 50)
      return alert("Nội dung phải có ít nhất 50 ký tự!");

    onSubmit(form);
    alert(editing ? "Cập nhật thành công!" : "Đăng bài thành công!");
    navigate(editing ? `/posts/${form.id}` : "/");
  };

  const handleCancel = () => {
    navigate(editing ? `/posts/${form.id}` : "/");
  };

  return (
    <section className="post-form-container">
      <h2 className="form-title">
        {editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}
      </h2>

      <form onSubmit={handleSubmit} className="post-form">
        <label>Tiêu đề</label>
        <input
          type="text"
          name="title"
          placeholder="Nhập tiêu đề bài viết..."
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Tác giả</label>
        <input
          type="text"
          name="author"
          placeholder="Tên tác giả"
          value={form.author}
          onChange={handleChange}
          required
        />

        <label>Ảnh thumbnail (URL)</label>
        <input
          type="text"
          name="thumbnail"
          placeholder="https://example.com/image.jpg"
          value={form.thumbnail}
          onChange={handleChange}
        />

        <label>Chủ đề</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Đời sống</option>
          <option>Khác</option>
        </select>

        <label>Nội dung</label>
        <textarea
          name="content"
          placeholder="Nhập nội dung bài viết..."
          value={form.content}
          onChange={handleChange}
          className="content-box"
        />

        <div className="form-actions">
          <button type="button" onClick={handleCancel} className="btn-cancel">
            Hủy
          </button>
          <button
            type="submit"
            className={editing ? "btn-update" : "btn-submit"}
          >
            {editing ? "Cập nhật" : "Đăng bài"}
          </button>
        </div>
      </form>
    </section>
  );
};
