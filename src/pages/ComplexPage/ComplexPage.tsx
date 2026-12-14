import {useEffect} from 'react'; // імпорт стандартного хука React useEffect
import {useAppDispatch} from "../../redux/hooks/useAppDespatch.tsx";   // імпорт типізованого хука useAppDispatch, який дозволяє відправляти actions/запити на сервер) у Redux
import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";   // імпорт типізованого хука useAppSelector, за допомогою якого компонент дістає потрібні дані зі сховища Redux
import {postSliceActions} from "../../redux/slices/PostSlice.ts";    // імпорт набору екшенів зі слайсу постів postSlice
import {commentSliceActions} from "../../redux/slices/CommentSlice.ts"; // імпорт набору екшенів зі слайсу коментів commentSlice
import {userSliceActions} from "../../redux/slices/UserSlice.ts";   // імпорт набору екшенів зі слайсу юзерів userSlice
import './ComplexPage.css' // імпорт стилізації

const ComplexPage = () => {   // оголошення сторінки постів
    // за допомогою кастомного хука useAppSelector, підтягуємо масив юзерів з userSlice,  масив постів з postSlice та масив коментів з commentSlice глобального
    // сховища store - компонент перемальовується як тільки оновлюються ці масиви
    const users = useAppSelector(state => state.userSlice.users);
    const posts = useAppSelector(state => state.postSlice.posts);
    const comments = useAppSelector(state => state.commentSlice.comments);
    const dispatch = useAppDispatch();   // ініціалізація функції dispatch для подальшого завантаження даних за допомогою кастомного хука useAppDispatch
    useEffect(() => { // за допомогою функції диспетчеризації dispatch запускає запит на отримання юзерів (loadUsers), постів(loadPosts) та коментарів(loadComments) один раз
        // після першого відкриття сторінки (за одноразове відкриття відповідає порожній масив залежностей []); включає попередню перевірку наявності цих масивів у глобальному сховищі в результаті попереднього
        // завантаження - завантаження з сервера здійснюється лише у випадку відсутності даних масивів у глобальному сховищі (!users.length, !posts.length, !comments.length)
        if (!users.length) {
            dispatch(userSliceActions.loadUsers());
        }
        if (!posts.length) {
            dispatch(postSliceActions.loadPosts());
        }
        if (!comments.length) {
            dispatch(commentSliceActions.loadComments());
        }
    }, []);

    return (   // повертає відображення сторінки
        <div className ='mainBox'>
            {users.map((user) => { // запускає зовнішній цикл по масиву всіх користувачів, щоб створити окремий блок для кожного
                const userPosts = posts.filter((post) => post.userId === user.id);   // із загального масиву постів відфільтровує лише
                    // ті пости, у яких поле userId збігається з id поточного користувача
            return (   // створює картку конкретного користувача з класом userBox та унікальним ключем key={user.id}, відображає на ній userName та назву розділу POSTS
                <div className={'userBox'} key={user.id}>
                    <h1 className={'textStyle'}><strong>{user.name}</strong></h1>
                    <p><strong>POSTS</strong></p>

                    {userPosts.map((post) => {   // запускає вкладений цикл по відфільтрованих постах поточного користувача
                        const postComments = comments.filter((comment) => post.id === comment.postId); // із загального масиву comments відбирає лише ті
                        // коментарі, які належать саме до цього поста (post.id === comment.postId)
                        return(   // створює окремий контейнер-картку для поста та його коментарів із класом postBox, відображає на ній заголовок, тіло поста та назву розділу COMMENTS

                            <div className={'postBox'} key={post.id}>
                                <h1><strong>Post title:</strong> {post.title}</h1>
                                <p><strong>Post body:</strong> {post.body}</p>
                                <p><strong>COMMENTS:</strong></p>
                                {postComments.map (comment => {   // перебирає відфільтровані коментарі та виводить текст кожного з них всередині елемента списку
                                return (
                                    <ul key={comment.id}>
                                        <li>-{comment.body}</li>
                                    </ul>

                                )
                            })}
                            </div>
                        )
                    })}

                </div>
            )
            }
            )}
        </div>
    );
};

export default ComplexPage; // експорт компонента за замовчуванням