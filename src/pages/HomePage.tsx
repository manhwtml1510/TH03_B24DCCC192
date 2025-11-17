import React, { useState } from "react";
import { useProductContext } from "../context/ProductContext";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Pagination from "../components/PageNumber";
import ProductList from "../components/ProductList";

const HomePage: React.FC = () => {
    const { products } = useProductContext();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [page, setPage] = useState(1);

    const filtered = products.filter((p) => {
        const ten = p.ten?.toLowerCase() || "";
        return (
            ten.includes(search.toLowerCase()) &&
            (!category || p.danhMuc === category) &&
            (!minPrice || p.gia >= Number(minPrice)) &&
            (!maxPrice || p.gia <= Number(maxPrice))
        );
    });


    const pageSize = 6;
    const totalPages = Math.ceil(filtered.length / pageSize);
    const start = (page - 1) * pageSize;
    const paginated = filtered.slice(start, start + pageSize);


    return (
        <div className="p-4">
            <SearchBar search={search} setSearch={setSearch} />
            <Filter
                category={category}
                setCategory={setCategory}
                minPrice={minPrice}
                maxPrice={maxPrice}
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
            />
            <ProductList products={paginated} />

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </div>
    );
};

export default HomePage;