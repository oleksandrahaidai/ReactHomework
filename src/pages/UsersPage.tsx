import {useEffect} from 'react';   // імпорт стандартного хука React useEffect
import {useAppDispatch} from "../redux/hooks/useAppDespatch.tsx";   // імпорт типізованого хука useAppDispatch, який дозволяє відправляти actions/запити на сервер) у Redux
import {useAppSelector} from "../redux/hooks/useAppSelector.tsx";   // імпорт типізованого хука useAppSelector, за допомогою якого компонент дістає потрібні дані зі сховища Redux
import {userSliceActions} from "../redux/slices/UserSlice.ts";    // імпорт набору екшенів зі слайсу постів userSlice
import {UserComponent} from "../components/UserComponent.tsx";   // імпорт UserComponent, який відповідає за відображення окремого юзера

 export const UsersPage = () => {   // оголошення сторінки постів
     const {users} = useAppSelector(state => state.userSlice);   //за допомогою кастомного хука useAppSelector,
     // підтягуємо масив юзерів з userSlice глобального сховища store - компонент перемальовується як тільки оновлюється цей масив
     const dispatch = useAppDispatch();   // ініціалізація функції dispatch для подальшого завантаження даних за допомогою кастомного хука useAppDispatch
     useEffect(() => {   // за допомогою функції диспетчеризації dispatch запускає запит на отримання юзерів (loadUsers) один раз
        // після першого відкриття сторінки (за одноразове відкриття відповідає порожній масив залежностей [])
        dispatch (userSliceActions.loadUsers());
     }, []);
     return (   // повертає JSX-розмітку сторінки
        // масив юзерів перебирається методом .map(); для кожного об'єкта user створюється окремий компонент <UserComponent/>,
        // якому передаються дані цього юзера в пропс item, а в атрибут key записується унікальний ідентифікатор user.id
        <div>
            {users.map(user => (<UserComponent item={user} key={user.id} />))}
        </div>
     );
};

