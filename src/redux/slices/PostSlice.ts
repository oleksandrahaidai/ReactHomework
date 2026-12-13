import {createSlice} from "@reduxjs/toolkit";
import type {IPost} from "../../models/IPost.ts";
import {loadPosts} from "../../services/api.postService.ts";

 type PostSliceType = {
     posts: IPost[]
 }
const initialState: PostSliceType = {posts:[]}

export const postSlice = createSlice({
    name: "postSlice",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadPosts.fulfilled, (state, action) => {
                state.posts = action.payload;
            })
            .addCase(loadPosts.rejected, (state, action) => {
                console.log(state);
                console.log(action);
            })
    }
})

export const postSliceActions = {
     ...postSlice.actions, loadPosts
}

