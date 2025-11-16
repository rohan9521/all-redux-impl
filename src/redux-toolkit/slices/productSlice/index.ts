import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product, ProductPayload } from "../../../redux/reducers/ProductReducer";

export const productSlice = createSlice({
    name: 'Products',
    initialState: {products:[] as Product[]},
    reducers:{
        addProduct:(state,action:PayloadAction<Product>)=>{
            state.products = [...state.products,action.payload]
        },
        removeProduct:(state,action:PayloadAction<ProductPayload>)=>{
            state.products = state.products.filter(prod=> prod.id !== action.payload.id)
        },
        clearProducts:(state)=>{
            state.products = []
        },
        updateProductQty:(state,action:PayloadAction<ProductPayload>)=>{
            state.products = state.products.map(prod=>{
                if(prod.id === action.payload.id){
                    return {...prod, qty: action.payload.qty}
                }
                return prod
            })
        }
    }
})
export const {addProduct,removeProduct,clearProducts,updateProductQty} = productSlice.actions;
export default productSlice.reducer;