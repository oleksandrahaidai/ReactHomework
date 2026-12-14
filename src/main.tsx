import { createRoot } from 'react-dom/client'   // імпорт функції для ініціалізації та рендерингу React-додатку в DOM
import './index.css'   // підключення глобальних стилів додатку
import {Provider} from "react-redux";   // імпорт компонентів-провайдерів для підключення Redux
import {RouterProvider} from "react-router-dom"; // імпорт компонентів-провайдерів для маршрутизації
import {routes} from "./router/router.tsx";   // імпорт налаштувань маршрутів
import {store} from "./redux/store.ts";   // імпорт глобального сховища стану

// entry point додатку, де підключається система навігації сайтом Router за допомогою {routes},
// глобальне сховище даних Redux {store} та запускається рендеринг усього додатку в браузері
// <Provider store={store}> — робить глобальний стан Redux доступним для всіх компонентів додатку
// <RouterProvider router={routes} /> — відображає потрібні сторінки залежно від URL
createRoot(document.getElementById('root')!).render(
    <Provider store ={store}>
        <RouterProvider router = {routes}/>
    </Provider>)
