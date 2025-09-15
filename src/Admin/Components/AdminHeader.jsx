import React, { useEffect, useState } from 'react'
import { FiLogOut } from "react-icons/fi";
import { Link } from 'react-router-dom';
import { useTheme } from "../../Components/ThemeContext";
import '../../../src/ToggleSwitch.css';
import { MdSettings } from "react-icons/md";
import { getAdminDetailsAPI } from '../../Services/allAPIs';
import { serverURL } from '../../Services/ServerUrl';


function AdminHeader() {
  const { theme, toggleTheme } = useTheme();
  const [adminDetails, setAdminDetails] = useState({})
  const [token, setToken] = useState("")

  useEffect(() => {
    let admintoken = sessionStorage.getItem("token")
    let adminDetails = JSON.parse(sessionStorage.getItem("existingUser"))
    console.log(adminDetails);

    if (admintoken) {
      setToken(admintoken)
      if (adminDetails) {
        setAdminDetails(adminDetails);
      }
    }

    const getadmindetails = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const reqheaders = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };
        const result = await getAdminDetailsAPI(reqheaders);
        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data));
          setAdminDetails(result.data);
        }
      } catch (error) {
       res.status(500).json( error);
      }
    };
    getadmindetails()
  }, [])

 const handleLogout = () => {
  sessionStorage.clear()
}

  return (
    <div className={`App ${theme}`} >
      <nav>
        <div className='flex justify-evenly text-white font-semibold bg-green-800 py-5 items-center text-xl '>
          <Link to={'/admin-home'}> <h2 className='px-5 flex'><img src="https://freesvg.org/img/eco_nuevo.png" alt="" height={20} width={30} />Ecoguardian</h2></Link>
          <Link to={'/admin-home'}> <div className="hover:text-lime-100">Home</div></Link>
          <Link to={'/admin-approval'}>   <div className="hover:text-lime-100">Approvals</div></Link>
          <Link to={'/admin-requests'}> <div className="hover:text-lime-100">Requests</div></Link>
          <Link to={'/admin-agents'}><div className="hover:text-lime-100">Agents</div></Link>
          <Link to={'/admin-settings'}><div className="hover:text-lime-100 text-2xl"><MdSettings /></div></Link>
          {
            token ?
              <img src={adminDetails?.profilephoto ? `${serverURL}/uploads/${adminDetails.profilephoto}`
                : "https://tse3.mm.bing.net/th/id/OIP.c2mXS1vyTvT_2W8KY7C31gAAAA?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3"}
                className="w-8 h-8 rounded-full object-cover" />

              : "No photos"
          }
          <Link to={'/'}> <div className="flex px-1 gap-1"><button onClick={handleLogout} className='flex items-center gap-2'>Logout<FiLogOut className='text-2xl' /></button></div></Link>
          <label className="switch">
            <input type="checkbox" onChange={toggleTheme} checked={theme === 'dark'}/>
            <span className="slider round"></span>
          </label>
        </div>
      </nav>

      <marquee behavior="" direction=""> <h1 className='text-green-600 font-semibold text-xl mt-3'>Welcome, Admin. Trim the clutter, tune the earth, and let nature bloom in harmony.</h1></marquee>


    </div>
  )
}

export default AdminHeader
