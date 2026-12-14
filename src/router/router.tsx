import {createBrowserRouter} from "react-router-dom";   // імпорт функції createBrowserRouter, яка створює сучасний роутер на основі History API браузера
import {MainLayout} from "../layouts/MainLayout.tsx";   // імпорт основного макета MainLayout
import {UsersPage} from "../pages/UsersPage.tsx";   // імпорт усіх сторінок: UsersPage, PostsPage, CommentsPage, ComplexPage, які потрібно відображати при переході за посиланнями
import PostsPage from "../pages/PostsPage.tsx";
import {CommentsPage} from "../pages/CommentsPage.tsx";
import ComplexPage from "../pages/ComplexPage/ComplexPage.tsx";

// файл налаштовує маршрутизацію за допомогою BrowserRouter
export const routes = createBrowserRouter([   // cтворює та експортує об'єкт routes із масивом правил маршрутизації, який потім передається у <RouterProvider router={routes}/> у файлі main.tsx.
    {path:'/', element: <MainLayout/>,   // визначає кореневий маршрут (/); при відкритті сайту завжди рендериться компонент <MainLayout/>
        children: [   // задає масив дочірніх маршрутів - усі сторінки з цього списку будуть відображатися замість <Outlet/> всередині <MainLayout/>
            {path: 'users', element: <UsersPage/>},   // при переході на /users підставляє сторінку користувачів
            {path: 'posts', element: <PostsPage/>},   // при переході на /posts підставляє сторінку постів
            {path: 'comments', element: <CommentsPage/>},   // при переході на /comments підставляє сторінку коментарів
            {path: 'complex', element: <ComplexPage/>}   // при переході на /complex підставляє комбіновану сторінку відображення користувачів, постів та коментарів
]}
])