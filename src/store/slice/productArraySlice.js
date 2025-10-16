import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedCategory: 'all',
    products: null
};

const FeedSlice = createSlice({
    name: 'feedSlice',
    initialState,
    reducers: {
        setSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload ?? null;
        },
        setProducts: (state, action) => {
            state.products = action.payload ?? null;
        },
    }
});

export const {
    setSelectedCategory,
    setProducts,
} = FeedSlice.actions;

export default FeedSlice.reducer;

