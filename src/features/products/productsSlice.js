import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProductsAPI } from "./productsAPI";

// Async thunk to fetch products
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async() => {
        return await fetchProductsAPI();
    }
);

const productsSlice = createSlice({
    name: "products",
    initialState: {
        items: [],
        status: "idle",
        search: "",
        category: "all",
        sort: "none",
    },
    reducers: {
        setSearch(state, action) {
            state.search = action.payload;
        },
        setCategory(state, action) {
            state.category = action.payload;
        },
        setSort(state, action) {
            state.sort = action.payload; // "asc" or "desc"
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.items = action.payload;
                state.status = "succeeded";
            });
    },
});

export const { setSearch, setCategory, setSort } = productsSlice.actions;
export default productsSlice.reducer;