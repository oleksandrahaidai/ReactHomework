import {useAppDispatch} from "../redux/hooks/useAppDespatch.tsx";
import {useAppSelector} from "../redux/hooks/useAppSelector.tsx";
import {useEffect} from "react";
import {commentSliceActions} from "../redux/slices/CommentSlice.ts";
import CommentComponent from "../components/CommentComponent.tsx";

 export const CommentsPage = () => {
   const {commentSlice: {comments}} = useAppSelector(state => state)
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch (commentSliceActions.loadComments())
    }, []);
    return (
        <div>
            {comments.map((comment) => (<CommentComponent key={comment.id} item ={comment} />))}
        </div>
    );
};

export default CommentsPage;