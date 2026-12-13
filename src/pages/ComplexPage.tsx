import {useEffect} from 'react';
import {useAppDispatch} from "../redux/hooks/useAppDespatch.tsx";
import {useAppSelector} from "../redux/hooks/useAppSelector.tsx";
import {postSliceActions} from "../redux/slices/PostSlice.ts";
import {commentSliceActions} from "../redux/slices/CommentSlice.ts";
import {userSliceActions} from "../redux/slices/UserSlice.ts";
import './ComplexPage.css'

const ComplexPage = () => {

    const {userSlice:{users}, postSlice:{posts}, commentSlice:{comments}} = useAppSelector(state => state);
    const dispatch = useAppDispatch();
    useEffect(() => {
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

        return (
        <div className ='mainBox'>
            {users.map((user) => {
                const userPosts = posts.filter((post) => post.userId === user.id);
            return (
                <div className={'userBox'} key={user.id}>
                    <h1 className={'textStyle'}><strong>{user.name}</strong></h1>
                    <p><strong>POSTS</strong></p>

                    {userPosts.map((post) => {
                        const postComments = comments.filter((comment) => post.id === comment.postId);
                        return(
                            <div className={'postBox'} key={post.id}>
                                <h1><strong>Post title:</strong> {post.title}</h1>
                                <p><strong>Post body:</strong> {post.body}</p>
                                <p><strong>COMMENTS:</strong></p>
                                {postComments.map (comment => {
                                return (
                                    <ul>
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

export default ComplexPage;