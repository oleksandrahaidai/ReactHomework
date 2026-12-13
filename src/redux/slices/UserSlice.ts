import {createSlice} from "@reduxjs/toolkit";
import type {IUser} from "../../models/IUser.ts";
import {loadUsers} from "../../services/api.userService.ts";

type UserSliceState = {
    users: IUser[]
}

const initialState: UserSliceState = {users:[]}

export const userSlice = createSlice({
    name: "userSlice",
    initialState: initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(loadUsers.fulfilled, (state, action) => {
                state.users = action.payload;
            })
            .addCase(loadUsers.rejected, (state, action) => {
                console.log(state);
                console.log(action);
            })
    }
})

export const userSliceActions = {
  ...userSlice.actions, loadUsers
}