import React from "react";

interface Props {
    search: string;
    setSearch: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ search, setSearch }) => {
    return (
        <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm sản phẩm..."
            className="border px-3 py-2 rounded w-full"
        />
    );
};

export default SearchBar;