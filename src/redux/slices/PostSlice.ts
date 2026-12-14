import {createSlice} from "@reduxjs/toolkit";   // імпорт функції createSlice з Redux Toolkit, яка автоматично генерує редьюсери та дії для частини глобального сховища
import type {IPost} from "../../models/IPost.ts";   // імпорт типу IPost, що описує структуру одного об'єкта поста
import {loadPosts} from "../../services/api.postService.ts";   // імпорт асинхронного запиту loadPosts, який завантажує пости з сервера

type PostSliceType = {  // типізація - структура стану слайсу з постами
     posts: IPost[]
 }
const initialState: PostSliceType = {posts:[]}   // початковий слайс з постами при запуску додатку — порожній масив posts
export const postSlice = createSlice({   // створення та експорт слайсу з постами
    name: "postSlice",   // унікальне ім'я гілки стану в Redux
    initialState: initialState,    // підключення початкового стану
    reducers: {},   // порожній об'єкт для синхронних дій
    extraReducers: (builder) => {  // блок для обробки асинхронних дій (createAsyncThunk)
        builder
            .addCase(loadPosts.fulfilled, (state, action) => {
                state.posts = action.payload;   // додаємо кейс, коли запит loadPosts виконався успішно (fulfilled) - тоді отримані з сервера
                // дані (action.payload) записуються у поле state.posts
            })
            .addCase(loadPosts.rejected, (state, action) => {
                // додаємо кейс, коли під час запиту loadPosts сталася помилка (rejected) - інформація про стан та помилку виводиться в консоль
                console.log(state);
                console.log(action);
            })
    }
})

export const postSliceActions = {   // об'єднуємо дії слайсу (reducers) та асинхронний запит loadPosts в один об'єкт postSliceActions для зручного виклику через dispatch у компонентах
     ...postSlice.actions, loadPosts
}

