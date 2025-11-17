import { Product } from "../types/product";

type Action =
  | { type: "ADD_PRODUCT"; payload: Omit<Product, "id"> }
  | { type: "UPDATE_PRODUCT"; payload: { id: number; updatedData: Partial<Product> } }
  | { type: "DELETE_PRODUCT"; payload: number };

export const productReducer = (state: Product[], action: Action): Product[] => {
    switch (action.type) {
        case "ADD_PRODUCT": {
            const newId = state.length > 0 ? Math.max(...state.map((p) => p.id)) + 1 : 1;
            return [...state, { ...action.payload, id: newId }];
        }
        case "UPDATE_PRODUCT": {
            return state.map(p =>
                p.id === action.payload.id
                    ? { ...p, ...action.payload.updatedData }
                    : p
            );
        }
        case "DELETE_PRODUCT": {
            return state.filter((p) => p.id !== action.payload);
        }
        default:
            return state;
    }
};
