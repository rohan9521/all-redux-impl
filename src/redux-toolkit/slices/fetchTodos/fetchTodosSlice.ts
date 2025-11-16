import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk(
  "fetchTodos/fettchTodos",
  async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    return data;
  }
);

export const todosSlice = createSlice({
  name: "fetchTodosSlce",
  reducers: {},
  initialState: {
    data: [] as any[],
    isLoading: false,
    error: undefined as string | undefined,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchTodos.fulfilled, (state,action)=>{
        state.isLoading = false;
        state.data = action.payload;
    })
    builder.addCase(fetchTodos.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message as string;
    });
  },
});

export default todosSlice.reducer;
