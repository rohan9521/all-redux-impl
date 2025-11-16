
interface ProductState {
  products: Product[];
}   
const state:ProductState= {
  products: [],
};
export interface Product {
  id: number;
  name: string;
  qty: number;
}
export interface ProductPayload {
  id: number;
  name?: string;
  qty: number;
}
interface ProductActionType {
  type:
    | "ADD_PRODUCT"
    | "REMOVE_PRODUCT"
    | "CLEAR_PRODUCTS"
    | "UPDATE_PRODUCT_QTY";
  payload: ProductPayload;
}
export const ProductReducer = (prevState = state, action: ProductActionType) => {
    console.log("ProductReducer - action", action);
  switch (action.type) {
    case "ADD_PRODUCT": {
      return {
        ...prevState,
        products: [...prevState.products, action.payload],
      };
    }
    case "REMOVE_PRODUCT": {
      const filteredProducts = prevState.products.filter(
        (prod: any) => prod.id !== action.payload.id
      );
      return { ...prevState, products: filteredProducts };
    }
    case "CLEAR_PRODUCTS": {
      return { ...prevState, products: [] };
    }
    case "UPDATE_PRODUCT_QTY": {
      const updatedProducts = prevState.products.map((prod: Product) => {
        if (prod.id === action.payload.id) {
          return { ...prod, qty: action.payload.qty };
        }
     return prod
      });
      return { ...prevState, products: updatedProducts };
    }
    default: {
      return prevState;
    }
  }
};
