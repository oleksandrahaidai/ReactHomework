import {type FC} from 'react';
import type {IUser} from "../models/IUser.ts";

type UserPropType = {
    item: IUser;
}
export const UserComponent:FC<UserPropType> = ({item}) => {
    return (
        <div>
            <p>{item.id}-{item.name}</p>
        </div>
    );
};

