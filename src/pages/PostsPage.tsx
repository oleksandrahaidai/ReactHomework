import {useEffect} from 'react';   // імпорт стандартного хука React useEffect
import {useAppDispatch} from "../redux/hooks/useAppDespatch.tsx";   // імпорт типізованого хука useAppDispatch, який дозволяє відправляти actions/запити на сервер) у Redux
import {useAppSelector} from "../redux/hooks/useAppSelector.tsx";   // імпорт типізованого хука useAppSelector, за допомогою якого компонент дістає потрібні дані зі сховища Redux
import {postSliceActions} from "../redux/slices/PostSlice.ts";    //  імпорт набору екшенів зі слайсу постів postSlice
import PostComponent from "../components/PostComponent.tsx";   // імпорт PostComponent, який відповідає за відображення окремого посту юзера

const PostsPage = () => {   //оголошення сторінки постів
    const {posts} = useAppSelector(state => state.postSlice)   //за допомогою кастомного хука useAppSelector,
    // підтягуємо масив постів з postSlice глобального сховища store - компонент перемальовується як тільки оновлюється цей масив
    const dispatch = useAppDispatch();   // ініціалізація функції dispatch для подальшого завантаження даних за допомогою кастомного хука useAppDispatch
    useEffect(() => {   // за допомогою функції диспетчеризації dispatch запускає запит на отримання постів (loadPosts) один раз
        // після першого відкриття сторінки (за одноразове відкриття відповідає порожній масив залежностей [])
        dispatch (postSliceActions.loadPosts())
    }, []);
    return (   // повертає JSX-розмітку сторінки
        // масив постів перебирається методом .map(); для кожного об'єкта post створюється окремий компонент <PostComponent/>,
        // якому передаються дані цього поста в пропс item, а в атрибут key записується унікальний ідентифікатор post.id
        <div>
            {posts.map((post) => (<PostComponent item ={post} key={post.id}/>))}
        </div>
    );
};

export default PostsPage; // експорт компонента за замовчуванням