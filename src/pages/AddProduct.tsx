import React from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProductContext } from "../context/ProductContext";

const AddProductPage: React.FC = () => {
  const { addProduct } = useProductContext();
  const navigate = useNavigate();

  const handleAdd = (data: any) => {
    addProduct(data);
    navigate("/");
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl mb-4">Thêm sản phẩm mới</h2>
      <ProductForm onSubmit={handleAdd} />
    </div>
  );
};

export default AddProductPage;
