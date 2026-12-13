import {useEffect} from 'react';
import {useAppDispatch} from "../redux/hooks/useAppDespatch.tsx";
import {useAppSelector} from "../redux/hooks/useAppSelector.tsx";
import {userSliceActions} from "../redux/slices/UserSlice.ts";
import {UserComponent} from "../components/UserComponent.tsx";

 export const UsersPage = () => {
    const {userSlice: {users}} = useAppSelector(state => state);
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch (userSliceActions.loadUsers());
    }, []);
    return (
        <div>
            {users.map(user => (<UserComponent item={user} key={user.id} />))}
        </div>
    );
};

