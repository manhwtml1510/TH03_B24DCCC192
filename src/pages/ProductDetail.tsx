import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProductContext();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="p-4">Sản phẩm không tồn tại.</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Chi tiết sản phẩm</h2>
      <p><strong>ID:</strong> {product.id}</p>
      <p><strong>Tên:</strong> {product.ten}</p>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>

      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={() => navigate(`/edit/${product.id}`)}
      >
        Chỉnh sửa
      </button>
    </div>
  );
}