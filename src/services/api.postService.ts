import {createAsyncThunk} from "@reduxjs/toolkit";
import type {IPost} from "../models/IPost.ts";


export const loadPosts = createAsyncThunk (
    'postSlice/loadPosts',

    async (_, ThunkAPI) => {
        try{
            const posts: IPost[] = await fetch ('https://jsonplaceholder.typicode.com/posts')
                .then(res => res.json())
            return ThunkAPI.fulfillWithValue(posts);
        } catch (e) {
            console.log (e);
            return ThunkAPI.rejectWithValue ('error loading posts ');
        }

    }
)