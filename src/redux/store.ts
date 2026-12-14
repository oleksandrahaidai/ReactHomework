import {configureStore} from "@reduxjs/toolkit"; // імпорт функції для створення та налаштування Redux сховища
import {userSlice} from "./slices/UserSlice.ts";  // імпорт слайсу користувачів
import {postSlice} from "./slices/PostSlice.ts";   // імпорт слайсу постів
import {commentSlice} from "./slices/CommentSlice.ts";   // імпорт слайсу коментарів

export const store = configureStore({   // створюємо та експортуємо глобальне сховище, яке складається з 3х частин-слайсів: userSlice, postSlice, commentSlice
    reducer: {
        userSlice: userSlice.reducer,   // підключає ред'юсер користувачів до гілки state.userSlice
        postSlice: postSlice.reducer,   // підключає ред'юсер постів до гілки state.postSlice
        commentSlice: commentSlice.reducer   // підключає ред'юсер коментів до гілки state.commentSlice
    }
});