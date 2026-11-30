import {Link, useNavigate, Outlet} from 'react-router-dom'

const ChatList=()=> {
    return (
        <div className="bg-gray-100 h-screen">
            <ul>
                <li><span><h1>Shaquille O'Neal</h1></span></li>
                <li><span><h1>Kelechi Okah</h1></span></li>
                <li><span><h1>Tech Corp Recruiter</h1></span></li>
                <li><span><h1>Ma</h1></span></li>
                <li><span><h1>Peach Flower</h1></span></li>
                <li><span><h1>James Albert</h1></span></li>
            </ul>
        </div>
    )
}
export default ChatList;