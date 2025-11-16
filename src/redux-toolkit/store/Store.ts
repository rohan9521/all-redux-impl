import { combineSlices, configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slices/counterSlice";
import productReducer from "../slices/productSlice";
import todosSlice  from "../slices/fetchTodos/fetchTodosSlice";

export const store = configureStore({
  reducer:combineSlices({
    counter: counterReducer,
    products: productReducer,
    todosSlice: todosSlice
  }),
  devTools: {trace: true, traceLimit: 25},
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
