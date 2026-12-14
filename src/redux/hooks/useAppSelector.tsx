import {useSelector} from "react-redux";   // імпорт стандартного хука useSelector, за допомогою якого компонент дістає потрібні дані зі сховища Redux
import {store} from "../store.ts";   // імпорт глобального сховища


export const useAppSelector =  useSelector.withTypes<ReturnType< typeof store.getState>>()   // створює типізовану версію стандартного хука useSelector,
// що завдяки автоматичному підтягуванню типізації знає повну структуру глобального стану (state) і забезпечує автопідказки та перевірку типів при читанні даних зі сховища