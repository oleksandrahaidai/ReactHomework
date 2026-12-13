import {createSlice} from "@reduxjs/toolkit";
import type {IComment} from "../../models/IComment.ts";
import {loadComments} from "../../services/api.commentService.ts";

type CommentSliceType = {
    comments: IComment[]
}

const initialState: CommentSliceType = {comments:[]}

export const commentSlice = createSlice ({
    name: "commentSlice",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadComments.fulfilled, (state, action) => {
                state.comments = action.payload;
            })
            .addCase(loadComments.rejected, (state, action) => {
                console.log(state);
                console.log(action);
            })
    }
})

export const commentSliceActions = {
    ...commentSlice, loadComments
}