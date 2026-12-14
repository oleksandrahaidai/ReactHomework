import {createAsyncThunk} from "@reduxjs/toolkit";   // імпорт функції для створення асинхронних екшенів (thunks) у Redux Toolkit
import type {IPost} from "../models/IPost.ts";    // імпорт інтерфейсу IPost, що описує структуру одного об'єкта поста

export const loadPosts = createAsyncThunk (   // створює та експортує асинхронний екшен loadPosts для завантаження списку постів із сервера
    'postSlice/loadPosts',   // унікальна назва екшену, за якою генеруються стани pending, fulfilled, rejected
    async (_, ThunkAPI) => {   // асинхронна функція запиту; '_' - відсутність аргументів для виклику, ThunkAPI — об'єкт із методами Redux
        try{
            const posts: IPost[] = await fetch ('https://jsonplaceholder.typicode.com/posts')   // виконує GET-запит за постами
                .then(res => res.json())   // відповідь сервера перетворюється з JSON-формату у масив об'єктів
            return ThunkAPI.fulfillWithValue(posts);   // повертає успішний результат (масив постів) у extraReducers (fulfilled)
        } catch (e) {
            console.log (e);   // вивід помилки в консоль
            return ThunkAPI.rejectWithValue ('error loading posts ');   // повертає текст помилки у extraReducers (rejected)
        }
    })