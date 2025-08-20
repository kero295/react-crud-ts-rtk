import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import axios from "axios";

export type post = {
    id: number,
    title: string,
    body: string,
};

type postsState = {
    posts: post[],
    loading: boolean,
    error: string | null,
};

const initialState: postsState = {
    posts: [],
    loading: true,
    error: null,
};

export const fetchPosts = createAsyncThunk("posts/fetchposts", async () => {
    const res = await axios.get<post[]>("https://687250d876a5723aacd44914.mockapi.io/api/v1/posts")
    return res.data;
});

export const addPostToApi = createAsyncThunk("posts/addPosts", async (newPost:  Omit<post, "id">) => {
    const res = await axios.post<post>("https://687250d876a5723aacd44914.mockapi.io/api/v1/posts", newPost)
    return res.data;
});

export const deletePostFromApi = createAsyncThunk("posts/deletePosts", async (id: number) => {
     await axios.delete(`https://687250d876a5723aacd44914.mockapi.io/api/v1/posts/${id}`)
    return id;
});

export const udatePostFromApi = createAsyncThunk("posts/updatePosts", async (updatedPost: post) => {
    const res = await axios.put<post>(`https://687250d876a5723aacd44914.mockapi.io/api/v1/posts/${updatedPost.id}`, updatedPost)
    return res.data;
});

const  postsSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<post[]>) => {
                state.loading = false;
                state.posts = action.payload;
            })
            .addCase(fetchPosts.rejected, (state) => {
                state.loading = false;
                state.error = "Failed to fetch posts";
            })
            .addCase(addPostToApi.fulfilled, (state, action: PayloadAction<post>) => {
                state.posts.unshift(action.payload);
            })
            .addCase(deletePostFromApi.fulfilled, (state, action: PayloadAction<number>) => {
                state.posts = state.posts.filter(post => post.id !== action.payload);
            })
            .addCase(udatePostFromApi.fulfilled, (state, action: PayloadAction<post>) => {
                state.posts = state.posts.map(p => (p.id === action.payload.id ? action.payload : p));
            });
    },
});

export default postsSlice.reducer;