import {useDispatch} from "react-redux";   // імпорт стандартного хука useDispatch, який дозволяє відправляти actions/запити на сервер) у Redux
import {store} from "../store.ts";   // імпорт глобального сховища


export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>()   // створює типізовану версію стандартного хука useDispatch,
//що завдяки автоматичному підтягуванню типізації, дозволяє TypeScript коректно розпізнавати не лише звичайні actions, а й асинхронні thunks (наприклад, createAsyncThunk).
