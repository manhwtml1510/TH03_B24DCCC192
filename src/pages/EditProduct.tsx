import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";
export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, updateProduct } = useProductContext();

  const product = products.find((p) => p.id === Number(id));
  if (!product) return <p className="p-4">Không tìm thấy sản phẩm.</p>;

  const handleUpdate = (data: any) => {
    updateProduct(product.id, data);
    navigate("/");
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl mb-4">Chỉnh sửa sản phẩm</h2>
      <ProductForm initialValue={product} onSubmit={handleUpdate} />
    </div>
  );
}
