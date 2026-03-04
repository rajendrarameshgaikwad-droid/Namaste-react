import { useState } from "react";
import { LOGO_URL } from "../utils/constants"
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useSelector } from "react-redux";

const Header = () => {
    const [lable, setLable] = useState("login");
    const isOnline = useOnlineStatus();
    const cartItem  = useSelector((store) => store.cart.item);
    console.log({cartItem})
    return (
        <div className='flex justify-between shadow-lg h-28'>
            <div className='logo-container'>
                <img className="w-40 h-28" src={LOGO_URL} />
            </div>
            <div className='px-4 py-4'>
                <ul className="flex p-4 m-4 font-semibold">
                    <li className="px-4 flex">staus:{isOnline ? <p className="text-xs py-1 px-1 text-green-500">Online</p> : <p className="text-xs py-1 px-1 text-red-700">Offline</p>}</li>
                    <li className="px-4 hover:text-red-400"><Link to="/"> Home</Link></li>
                    <li className="px-4 hover:text-red-400"><Link to="/about"> About us</Link></li>
                    <li className="px-4 hover:text-red-400" ><Link to="/contact"> Contact us</Link></li>
                    <li className="px-4 hover:text-red-400"><Link to="/grocery"> Grocery</Link></li>
                    <li className="px-4 hover:text-red-400"><Link to="/cart"> Cart ({cartItem.length})</Link></li>
                    <button className="mx-4 px-2 py-2 bg-red-400 rounded-lg text-white" onClick={() => { lable === "login" ? setLable("logout") : setLable("login") }}>{lable}</button>
                </ul>


            </div>
        </div>
    )
}

export default Header