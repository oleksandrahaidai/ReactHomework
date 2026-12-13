
import {Link} from "react-router-dom";

const Menu = () => {
    return (
        <div>
            <ul className="menuStyle">
                <li><Link to={'/'}>HOME</Link></li>
                <li><Link to={'users/'}>USERS</Link></li>
                <li><Link to={'posts'}>POSTS</Link></li>
                <li><Link to={'comments'}>COMMENTS</Link></li>
                <li><Link to={'complex'}>COMPLEX</Link></li>

            </ul>

        </div>
    );
};

export default Menu;