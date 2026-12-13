import {createAsyncThunk} from "@reduxjs/toolkit";
import type {IComment} from "../models/IComment.ts";


export const loadComments = createAsyncThunk (
    'commentSlice/loadComments',
    async (_, ThunkAPI) => {
        try {
            const comments: IComment[] = await fetch('https://jsonplaceholder.typicode.com/comments')
                .then(res => res.json())
            return ThunkAPI.fulfillWithValue(comments);
        } catch (e) {
            console.error(e)
            return ThunkAPI.rejectWithValue('error loading comments');
        }
    })