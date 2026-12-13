import type {FC} from "react";
import type {IComment} from "../models/IComment.ts";

 export type CommentPropType = {
    item: IComment;
}
const CommentComponent:FC<CommentPropType> = ({item}) => {
    return (
        <div>
            <p>{item.id} - {item.name}</p>
        </div>
    );
};

export default CommentComponent;
