import {useEffect} from 'react';
import {useAppDispatch} from "../redux/hooks/useAppDespatch.tsx";
import {useAppSelector} from "../redux/hooks/useAppSelector.tsx";
import {postSliceActions} from "../redux/slices/PostSlice.ts";
import PostComponent from "../components/PostComponent.tsx";

const PostsPage = () => {
    const {postSlice:{posts}} = useAppSelector(state => state)
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch (postSliceActions.loadPosts())
    }, []);

    return (
        <div>
            {posts.map((post) => (<PostComponent item ={post} key={post.id}/>))}
        </div>
    );
};

export default PostsPage;