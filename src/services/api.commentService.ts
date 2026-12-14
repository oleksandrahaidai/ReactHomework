import {createAsyncThunk} from "@reduxjs/toolkit";   // імпорт функції для створення асинхронних екшенів (thunks) у Redux Toolkit
import type {IComment} from "../models/IComment.ts";  // імпорт інтерфейсу IComment, що описує структуру одного об'єкта коментаря

export const loadComments = createAsyncThunk (   // створює та експортує асинхронний екшен loadComments для завантаження списку коментарів із сервера
    'commentSlice/loadComments',   // унікальна назва екшену, за якою генеруються стани pending, fulfilled, rejected
    async (_, ThunkAPI) => {   // асинхронна функція запиту; '_' - відсутність аргументів для виклику, ThunkAPI — об'єкт із методами Redux
        try {
            const comments: IComment[] = await fetch('https://jsonplaceholder.typicode.com/comments')   // виконує GET-запит за коментарями
                .then(res => res.json())  // відповідь сервера перетворюється з JSON-формату у масив об'єктів
            return ThunkAPI.fulfillWithValue(comments);   // повертає успішний результат (масив коментарів) у extraReducers (fulfilled)
        } catch (e) {
            console.error(e)   // вивід помилки в консоль
            return ThunkAPI.rejectWithValue('error loading comments');   // повертає текст помилки у extraReducers (rejected)
        }
    })