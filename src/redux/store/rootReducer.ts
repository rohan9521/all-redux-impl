import { combineReducers } from "redux";
import { ProductReducer } from "../reducers/ProductReducer";
import { CountReducer } from "../reducers/CountReducer";

export const rootReducers = combineReducers ({
    count: CountReducer,
    products: ProductReducer,
}); 