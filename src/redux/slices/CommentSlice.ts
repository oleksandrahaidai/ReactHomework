import {createSlice} from "@reduxjs/toolkit";   // імпорт функції createSlice з Redux Toolkit, яка автоматично генерує редьюсери та дії для частини глобального сховища
import type {IComment} from "../../models/IComment.ts";   // імпорт типу IComment, що описує структуру одного об'єкта коментаря
import {loadComments} from "../../services/api.commentService.ts";   // імпорт асинхронного запиту loadComments, який завантажує коментарі з сервера.

type CommentSliceType = {   // типізація - структура стану слайсу з коментами
    comments: IComment[]
}
const initialState: CommentSliceType = {comments:[]}   // початковий слайс з коментами  при запуску додатку — порожній масив comments
export const commentSlice = createSlice ({   // створення та експорт слайсу з коментами
    name: "commentSlice", // унікальне ім'я гілки стану в Redux
    initialState: initialState,   // підключення початкового стану
    reducers: {},   // порожній об'єкт для синхронних дій
    extraReducers: (builder) => {   // блок для обробки асинхронних дій (createAsyncThunk)
        builder
            .addCase(loadComments.fulfilled, (state, action) => {
                state.comments = action.payload;   // додаємо кейс, коли запит loadComments виконався успішно (fulfilled) - тоді отримані з сервера
                // дані (action.payload) записуються у поле state.comments
            })
            .addCase(loadComments.rejected, (state, action) => {
                // додаємо кейс, коли під час запиту loadComments сталася помилка (rejected) - інформація про стан та помилку виводиться в консоль

                console.log(state);
                console.log(action);
            })
    }
})

export const commentSliceActions = {   // об'єднуємо дії слайсу (reducers) та асинхронний запит loadComments в один об'єкт commentSliceActions для зручного виклику через dispatch у компонентах
    ...commentSlice, loadComments
}