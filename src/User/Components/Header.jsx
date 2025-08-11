import React, { useEffect, useState } from 'react';
import { RiLoginCircleFill } from "react-icons/ri";
import { Link } from 'react-router-dom';
import { useTheme } from "../../Components/ThemeContext";
import '../../../src/ToggleSwitch.css';


function Header() {

const { theme, toggleTheme } = useTheme();
  const[token,setToken]=useState("")
  const [userData,setuserData]=useState({})

useEffect(()=>{
    let usertoken = sessionStorage.getItem("token")
       let userdetails = JSON.parse(sessionStorage.getItem("existingUser"))
       console.log(userdetails);
       
    if(usertoken){
      setToken(usertoken)
       if (userdetails) {
     setuserData(userdetails);
    }
    }
  },[token])
 
  return (
    <div className={`App ${theme}`}>
      <nav className={`text-xl h-16 w-full flex items-center justify-between px-6 
        ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-green-800 text-white'}
      `}>
        <Link to={'/'}>
          <h2 className="font-bold flex items-center gap-2">
            <img src="https://freesvg.org/img/eco_nuevo.png" alt="logo" height={30} width={30} />
            Ecoguardian
          </h2>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link to={'/'}><div className="hover:text-yellow-100">Home</div></Link>
          <Link to={'/recycle'}><div className="hover:text-yellow-100">Recycle Tips</div></Link>
          <Link to={'/contact'}><div className="hover:text-yellow-100">Contact Us</div></Link>
          <Link to={'/request'}><div className="hover:text-yellow-100">Requests</div></Link>
          <Link to={'/store'}><div className="hover:text-yellow-100">Store</div></Link>
          <Link to={'/settings'}><div className="hover:text-yellow-100">Settings</div></Link>

    
          {/* Login Button */}
         {
          token?
          <img src={userData?.profile || "https://tse3.mm.bing.net/th/id/OIP.c2mXS1vyTvT_2W8KY7C31gAAAA?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3"} className="w-8 h-8 rounded-full object-cover"/>
          :
           <Link to={'/auth'}>
            <button className="hover:text-yellow-100 flex items-center gap-1">
              Login <RiLoginCircleFill className="text-xl" />
            </button>
          </Link>
         }
          <label className="switch">
            <input
              type="checkbox"
              onChange={toggleTheme}
              checked={theme === 'dark'}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </nav>
    </div>
  );
}
export default Header;
