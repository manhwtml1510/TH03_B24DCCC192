import React, { useState } from "react";
import { Product } from "../types/product";

interface Props {
    initialValue?: Product;
    onSubmit: (data: Omit<Product, "id"> | Product) => void;
    isEdit?: boolean;
}

const ProductForm: React.FC<Props> = ({ initialValue, onSubmit, isEdit }) => {
    const [ten, setTen] = useState(initialValue?.ten || "");
    const [danhMuc, setDanhMuc] = useState(initialValue?.danhMuc || "");
    const [gia, setGia] = useState(initialValue?.gia || 0);
    const [soLuong, setSoLuong] = useState(initialValue?.soLuong || 0);
    const [moTa, setMoTa] = useState(initialValue?.moTa || "");

    const [errors, setErrors] = useState<{ [k: string]: string }>({});

    const validate = () => {
        const e: { [k: string]: string } = {};
        if (ten.length < 3) e.ten = "Tên phải có ít nhất 3 ký tự";
        if (!gia || gia <= 0) e.gia = "Giá phải là số dương";
        if (!soLuong || soLuong <= 0) e.soLuong = "Số lượng phải là số nguyên dương";
        if (!danhMuc) e.danhMuc = "Vui lòng chọn danh mục";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        const data = { ten, danhMuc, gia, soLuong, moTa };
        if (isEdit && initialValue) onSubmit({ id: initialValue.id, ...data });
        else onSubmit(data);
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-semibold text-center mb-6">
                {isEdit ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label htmlFor="ten" className="block text-sm font-medium text-gray-700">Tên sản phẩm</label>
                    <input
                        id="ten"
                        type="text"
                        value={ten}
                        onChange={(e) => setTen(e.target.value)}
                        className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Tên sản phẩm"
                    />
                    {errors.ten && <p className="text-red-500 text-sm mt-1">{errors.ten}</p>}
                </div>

                <div>
                    <label htmlFor="danhMuc" className="block text-sm font-medium text-gray-700">Danh mục</label>
                    <select
                        id="danhMuc"
                        value={danhMuc}
                        onChange={(e) => setDanhMuc(e.target.value)}
                        className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Chọn danh mục...</option>
                        <option value="Điện tử">Điện tử</option>
                        <option value="Quần áo">Quần áo</option>
                        <option value="Đồ ăn">Đồ ăn</option>
                        <option value="Sách">Sách</option>
                        <option value="Khác">Khác</option>
                    </select>
                    {errors.danhMuc && <p className="text-red-500 text-sm mt-1">{errors.danhMuc}</p>}
                </div>

                <div>
                    <label htmlFor="gia" className="block text-sm font-medium text-gray-700">Giá</label>
                    <input
                        id="gia"
                        type="number"
                        value={gia}
                        onChange={(e) => setGia(Number(e.target.value))}
                        className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Giá"
                    />
                    {errors.gia && <p className="text-red-500 text-sm mt-1">{errors.gia}</p>}
                </div>

                <div>
                    <label htmlFor="soLuong" className="block text-sm font-medium text-gray-700">Số lượng</label>
                    <input
                        id="soLuong"
                        type="number"
                        value={soLuong}
                        onChange={(e) => setSoLuong(Number(e.target.value))}
                        className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Số lượng"
                    />
                    {errors.soLuong && <p className="text-red-500 text-sm mt-1">{errors.soLuong}</p>}
                </div>

                <div>
                    <label htmlFor="moTa" className="block text-sm font-medium text-gray-700">Mô tả</label>
                    <textarea
                        id="moTa"
                        value={moTa}
                        onChange={(e) => setMoTa(e.target.value)}
                        className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Mô tả"
                    />
                </div>

                <button
                    type="submit"
                    className="mt-4 w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition duration-300"
                >
                    {isEdit ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
                </button>
            </form>
        </div>
    );
};

export default ProductForm;
