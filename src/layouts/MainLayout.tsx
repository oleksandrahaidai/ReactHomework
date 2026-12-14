import {Menu} from "../components/Menu/Menu.tsx"; // імпорт компонента Menu з файлу Menu.tsx
import {Outlet} from "react-router-dom"; // імпорт компонента Outlet з бібліотеки маршрутизації

export const MainLayout = () => {   // оголошує та експортує макет головної сторінки, на якій має бути Menu та елемент Outlet - приймає
    // різні сторінки, які підставляє React Router в залежності від поточної урли
    return (
        <div>
        <Menu/>
        <hr/>
        <Outlet/>
        </div>
    );
};

