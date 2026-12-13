import {createAsyncThunk} from "@reduxjs/toolkit";

export const loadUsers = createAsyncThunk(
     'users/loadUsers',
     async (_, ThunkAPI) => {
         try {
             const users = await fetch ('https://jsonplaceholder.typicode.com/users')
                 .then(res => res.json())
             return ThunkAPI.fulfillWithValue(users)
         } catch (e) {
         console.log(e)
             return ThunkAPI.rejectWithValue("error loadind users")
         }
    }
 )