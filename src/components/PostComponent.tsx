import {type FC} from 'react';
import type {IPost} from "../models/IPost.ts";

type PostPropType = {
    item: IPost;
}

const PostComponent:FC<PostPropType> = ({item}) => {
    return (
        <div>
            <p>{item.id} - {item.title}</p>
        </div>
    );
};

export default PostComponent;