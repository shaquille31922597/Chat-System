import { NavLink } from 'react-router-dom';

const NavBar=()=> {
    return (
        <nav>
            <ul className="">
                <li><NavLink to="/">Chats</NavLink></li>
                <li><NavLink to="/Camera">Camera</NavLink></li>
                <li><NavLink to="/Profile">Profile</NavLink></li>
            </ul>
        </nav>
    )
}
export default NavBar;