import React, { createContext, useContext, useReducer } from "react";
import { Product } from "../types/product";
import { productReducer } from "./productReducer";
import { initialProducts } from "../data/products";

interface ProductContextType {
    products: Product[];
    addProduct: (product: Omit<Product, "id">) => void;
    updateProduct: (id: number, updatedData: Partial<Product>) => void;
    deleteProduct: (id: number) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [products, dispatch] = useReducer(productReducer, initialProducts);

    const addProduct = (product: Omit<Product, "id">) => {
        dispatch({ type: "ADD_PRODUCT", payload: product });
    };

    const updateProduct = (id: number, updatedData: Partial<Product>) => {
        dispatch({ type: "UPDATE_PRODUCT", payload: { id, updatedData } });
    };

    const deleteProduct = (id: number) => {
        dispatch({ type: "DELETE_PRODUCT", payload: id });
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProductContext = () => {
    const context = useContext(ProductContext);
    if (!context) throw new Error("useProductContext must be used within ProductProvider");
    return context;
};
