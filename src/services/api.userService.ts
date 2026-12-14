import {createAsyncThunk} from "@reduxjs/toolkit";   // імпорт функції для створення асинхронних екшенів (thunks) у Redux Toolkit
import type {IUser} from "../models/IUser.ts";   // імпорт інтерфейсу IUser, що описує структуру одного об'єкта користувача

export const loadUsers = createAsyncThunk(  // створює та експортує асинхронний екшен loadUsers для завантаження списку користувачів із сервера
    'users/loadUsers',   // унікальна назва екшену, за якою генеруються стани pending, fulfilled, rejected
    async (_, ThunkAPI) => {    // асинхронна функція запиту; '_' - відсутність аргументів для виклику, ThunkAPI — об'єкт із методами Redux
        try {
             const users: IUser[] = await fetch ('https://jsonplaceholder.typicode.com/users')   // виконує GET-запит за юзерами
                 .then(res => res.json())   // відповідь сервера перетворюється з JSON-формату у масив об'єктів
             return ThunkAPI.fulfillWithValue(users)   // повертає успішний результат (масив юзерів) у extraReducers (fulfilled)
        } catch (e) {
         console.log(e)   // вивід помилки в консоль
             return ThunkAPI.rejectWithValue("error loadind users")    // повертає текст помилки у extraReducers (rejected)
        }
    })