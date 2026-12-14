import {type FC} from 'react';   // імпорт типу Functional Component з бібліотеки  react
import type {IUser} from "../models/IUser.ts";   //імпорт типу IUser (типізація постів) з файлу IUser.ts

type UserPropType = {   // створення типу для вхідних параметрів (пропсів) компонента UserComponent
    // (компонент очікує отримати об'єкт з обов'язковим полем item, яке відповідає структурі IUser)
    item: IUser;
}
export const UserComponent:FC<UserPropType> = ({item}) => {   //Оголошення функціонального компоненту UserComponent (
    // Відбувається його типізація (FC<UserPropType>), а також деструктуризація властивості item з загального об'єкта пропсів - ({item})
    return (
        <div>
            <p>{item.id}-{item.name}</p>
        </div>
    );
};

