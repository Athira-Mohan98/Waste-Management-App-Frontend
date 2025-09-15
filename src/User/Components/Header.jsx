import React, { useEffect, useState } from 'react';
import { RiLoginCircleFill } from "react-icons/ri";
import { Link } from 'react-router-dom';
import { useTheme } from "../../Components/ThemeContext";
import '../../../src/ToggleSwitch.css';
import { MdOutlineSettings } from "react-icons/md";
import { getUserDetailsAPI } from '../../Services/allAPIs';
import { serverURL } from '../../Services/ServerUrl';
import { FaBell } from "react-icons/fa";
import { io } from 'socket.io-client';
import { ToastContainer, toast } from 'react-toastify'

const socket = io('http://localhost:3000');
function Header() {

  const { theme, toggleTheme } = useTheme()
  const [token, setToken] = useState("")
  const [userData, setuserData] = useState({})
  const [newReplies, setNewReplies] = useState([])

 
   useEffect(() => {
    const savedReplies = JSON.parse(sessionStorage.getItem("notifications")) || []
    setNewReplies(savedReplies);


  }, []);

  useEffect(() => {
    let usertoken = sessionStorage.getItem("token")
    let userdetails = JSON.parse(sessionStorage.getItem("existingUser"))
    console.log(userdetails);

    if (usertoken) {
      setToken(usertoken)
      if (userdetails) {
        setuserData(userdetails);
      }
    }

    //to get userdetails
    const getuserdetails = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const reqheaders = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };
        const result = await getUserDetailsAPI(reqheaders);
        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data));
          setuserData(result.data);
        }
      } catch (error) {
        res.status(500).json(error)
      }
    };
    getuserdetails()
  }, [])

useEffect(() => {
  const userEmail  = JSON.parse(sessionStorage.getItem("existingUser"))?.email;
  if (!userEmail ) return

  socket.on(`reply-${userEmail}`, (message) => {
  toast.info("New reply received!",
     {
                        position: "top-center",
                        autoClose: 2000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                    })

  const existing = JSON.parse(sessionStorage.getItem("notifications")) || [];
  const updated = [...existing, message];

  sessionStorage.setItem("notifications", JSON.stringify(updated));
  setNewReplies(updated);
});
  return () => {
    socket.off(`reply-${userEmail }`);
  };
}, []);


  return (
    <div className={`App ${theme}`}>
      <nav className={`text-xl h-16 w-full flex items-center justify-between px-6 
        ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-green-800 text-white'}
      `}>
        <Link to={'/'}>
          <h2 className="font-bold flex items-center gap-2">
            <img src="https://freesvg.org/img/eco_nuevo.png" alt="logo" height={30} width={30} referrerPolicy='no-referrer' />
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
          <Link to={'/settings'}><div className="hover:text-yellow-100 text-2xl"><MdOutlineSettings /></div></Link>


          {/* Login Button */}
          {
            token ?
              <img src={userData?.profilephoto ? `${serverURL}/uploads/${userData.profilephoto}`
                : "https://tse3.mm.bing.net/th/id/OIP.c2mXS1vyTvT_2W8KY7C31gAAAA?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3"}
                className="w-8 h-8 rounded-full object-cover" />

              :
              <Link to={'/auth'}>
                <button className="hover:text-yellow-100 flex items-center gap-1">
                  Login <RiLoginCircleFill className="text-xl" />
                </button>
              </Link>
          }
          <label className="switch">
            <input type="checkbox" onChange={toggleTheme} checked={theme === 'dark'}/>
            <span className="slider round"></span>
          </label>
          <Link to='/notifications'><button className="relative" ><FaBell /> {newReplies.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
                  {newReplies.length}
                </span>
              )}
            </button>
          </Link>

        </div>
      </nav>
           <ToastContainer />
    </div>
  );
}
export default Header;
