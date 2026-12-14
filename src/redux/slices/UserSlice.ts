import {createSlice} from "@reduxjs/toolkit";   // імпорт функції createSlice з Redux Toolkit, яка автоматично генерує редьюсери та дії для частини глобального сховища
import type {IUser} from "../../models/IUser.ts";   // імпорт типу IUser, що описує структуру одного об'єкта юзера
import {loadUsers} from "../../services/api.userService.ts"  // імпорт асинхронного запиту loadГіукі, який завантажує пости з сервера

type UserSliceState = {   // типізація - структура стану слайсу з юзерами
    users: IUser[]
}
const initialState: UserSliceState = {users:[]}   // початковий слайс з юзерами при запуску додатку — порожній масив users
export const userSlice = createSlice({   // створення та експорт слайсу з юзерами
    name: "userSlice",   // унікальне ім'я гілки стану в Redux
    initialState: initialState,    // підключення початкового стану
    reducers: {},   // порожній об'єкт для синхронних дій
    extraReducers: builder => {   // блок для обробки асинхронних дій (createAsyncThunk)
        builder
            .addCase(loadUsers.fulfilled, (state, action) => {
                state.users = action.payload;   // додаємо кейс, коли запит loadUsers виконався успішно (fulfilled) - тоді отримані з сервера
                // дані (action.payload) записуються у поле state.users
            })
            .addCase(loadUsers.rejected, (state, action) => {
                // додаємо кейс, коли під час запиту loadUsers сталася помилка (rejected) - інформація про стан та помилку виводиться в консоль
                console.log(state);
                console.log(action);
            })
    }
})

export const userSliceActions = {    // об'єднуємо дії слайсу (reducers) та асинхронний запит loadUsers в один об'єкт userSliceActions для зручного виклику через dispatch у компонентах
  ...userSlice.actions, loadUsers
}