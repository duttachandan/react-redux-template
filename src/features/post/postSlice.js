import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchPosts } from "../../api/fetchPost";

const initialState = {
    status: '',
    post: [],
    error: null,
};

export const fetchPost = createAsyncThunk('posts/fetchPosts', fetchPosts)

const postSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        builder.addCase(fetchPost.pending, (state, action) => {
            state.status = 'pending'
        }).addCase(fetchPost.fulfilled, (state, action) => {
            state.status = 'succeeded',
                state.post = action.payload
        }).addCase(fetchPost.rejected, (state, action) => {
            state.status = "rejected"
            state.post = []
            state.error = action.error
        })
    }
})

export default postSlice.reducer;