import type {FC} from "react"; //імпорт типу Functional Component з бібліотеки  react
import type {IComment} from "../models/IComment.ts";   //імпорт типу IСomment (типізація коментів)з файлу IComment.ts

type CommentPropType = {
    item: IComment; // створення типу для вхідних параметрів (пропсів) компонента СommentComponent
     // (компонент очікує отримати об'єкт з обов'язковим полем item, яке відповідає структурі IComment)
}
const CommentComponent:FC<CommentPropType> = ({item}) => {   //Оголошення функціонального компоненту CommentComponent (
     // Відбувається його типізація (FC<CommentPropType>), а також деструктуризація властивості item з загального об'єкта пропсів- ({item})
    return ( // повертає JSX-розмітку, яку React перетворює на HTML-елементи на сторінці.
        <div>
            <p>{item.id} - {item.name}</p>
        </div>
    );
};
export default CommentComponent;
