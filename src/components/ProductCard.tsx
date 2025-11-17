import React from "react";
import { Product } from "../types/product";
import { Link, useNavigate } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";

interface Props {
    product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
    const navigate = useNavigate();
    const { deleteProduct } = useProductContext();
    const handleDelete = () => {
        if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${product.ten}"?`)) {
            deleteProduct(product.id);
        }
    };

    return (
        <div className="border p-4 rounded shadow-sm bg-white flex flex-col gap-2">
            <h3 className="text-lg font-semibold">{product.ten}</h3>
            <p><strong>Danh mục:</strong> {product.danhMuc}</p>
            <p><strong>Giá:</strong> {product.gia.toLocaleString()}đ</p>
            <p><strong>Số lượng:</strong> {product.soLuong}</p>
            <div className="flex justify-between mt-2">
                <Link
                    to={`/products/${product.id}`}
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                >Chi tiết
                </Link>
                <button
                    onClick={() => navigate(`/edit/${product.id}`)}
                    className="px-3 py-1 bg-green-500 text-white rounded"
                >Sửa
                </button>
                <button
                    onClick={handleDelete}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                >Xóa
                </button>
            </div>
        </div>
    );
};

export default ProductCard;