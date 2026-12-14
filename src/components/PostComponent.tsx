import {type FC} from 'react';   // імпорт типу Functional Component з бібліотеки  react
import type {IPost} from "../models/IPost.ts";   //імпорт типу IPost (типізація постів) з файлу IPost.ts

type PostPropType = {   // створення типу для вхідних параметрів (пропсів) компонента PostComponent
    // (компонент очікує отримати об'єкт з обов'язковим полем item, яке відповідає структурі IPost)
    item: IPost;
}
const PostComponent:FC<PostPropType> = ({item}) => {   //Оголошення функціонального компоненту PostComponent (
    // Відбувається його типізація (FC<PostPropType>), а також деструктуризація властивості item з загального об'єкта пропсів - ({item})
    return (   // повертає JSX-розмітку, яку React перетворює на HTML-елементи на сторінці
        <div>
            <p>{item.id} - {item.title}</p>
        </div>
    );
};

export default PostComponent;