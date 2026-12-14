import './Menu.css' //імпорт стилізації
import {Link} from "react-router-dom";   // імпорт компоненту Link із бібліотеки маршрутизації react-router-dom

export const Menu = () => {   //оголошення та експорт компонента Menu
    return ( // повертає JSX-розмітку, яку React відобразить на екрані
        // розмітка складається з елементів списку li (пункти меню) з посиланням всередині, де вказується куди перейде користувач після кліку на відповідний пункт меню
        <div>
            <ul className="menuStyle">
                <li><Link to={'/'}>HOME</Link></li>
                <li><Link to={'users'}>USERS</Link></li>
                <li><Link to={'posts'}>POSTS</Link></li>
                <li><Link to={'comments'}>COMMENTS</Link></li>
                <li><Link to={'complex'}>COMPLEX</Link></li>
            </ul>
        </div>
    );
};
