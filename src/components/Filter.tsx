import React from "react";

interface Props {
    category: string;
    setCategory: (value: string) => void;
    minPrice: string;
    maxPrice: string;
    setMinPrice: (value: string) => void;
    setMaxPrice: (value: string) => void;
}
const Filter: React.FC<Props> = ({
    category,
    setCategory,
    minPrice,
    maxPrice,
    setMinPrice,
    setMaxPrice,
}) => {
    return (
        <div className="flex flex-col md:flex-row gap-4 my-4">
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border px-3 py-2 rounded"
            >
                <option value="">Tất cả danh mục</option>
                <option value="Điện tử">Điện tử</option>
                <option value="Quần áo">Quần áo</option>
                <option value="Đồ ăn">Đồ ăn</option>
                <option value="Sách">Sách</option>
                <option value="Khác">Khác</option>
            </select>
            <input
                type="number"
                placeholder="Giá min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="border px-3 py-2 rounded w-full"
            />
            <input
                type="number"
                placeholder="Giá max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="border px-3 py-2 rounded w-full"
            />
        </div>
    );
};

export default Filter;