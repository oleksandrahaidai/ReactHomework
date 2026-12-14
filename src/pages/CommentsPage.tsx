import {useAppDispatch} from "../redux/hooks/useAppDespatch.tsx";   // імпорт типізованого хука useAppDispatch, який дозволяє відправляти actions/запити на сервер) у Redux
import {useAppSelector} from "../redux/hooks/useAppSelector.tsx";   // імпорт типізованого хука useAppSelector, за допомогою якого компонент дістає потрібні дані зі сховища Redux
import {useEffect} from "react";   // імпорт стандартного хука React useEffect
import {commentSliceActions} from "../redux/slices/CommentSlice.ts";   //  імпорт набору екшенів зі слайсу коментарів
import CommentComponent from "../components/CommentComponent.tsx";   // імпорт CommentComponent, який відповідає за відображення коментаря юзера

 export const CommentsPage = () => {   //оголошення та експорт сторінки коментів
     const {comments} = useAppSelector(state => state.commentSlice)   //за допомогою кастомного хука useAppSelector,
     // зробленого на основі useSelector, підтягуємо масив коментів з commentSlice глобального сховища store - компонент перемальовується як тільки оновлюється цей масив
     const dispatch = useAppDispatch(); // ініціалізація функції dispatch для подальшого завантаження даних за допомогою кастомного хука useAppDispatch
      useEffect(() => { // за допомогою функції диспетчеризації dispatch запускає запит на отримання коментарів (loadComments) один раз одразу
        // після першого відкриття сторінки(за одноразове відкриття відповідає порожній масив залежностей [])
        dispatch (commentSliceActions.loadComments())
      }, []);
      return ( // повертає JSX-розмітку сторінки
        // масив коментарів перебирається методом .map(); для кожного об'єкта comment створюється окремий компонент <CommentComponent/>,
        // якому передаються дані коментаря в пропс item, а в атрибут key записується унікальний ідентифікатор comment.id
        <div>
            {comments.map((comment) => (<CommentComponent key={comment.id} item ={comment} />))}
        </div>
    );
};

