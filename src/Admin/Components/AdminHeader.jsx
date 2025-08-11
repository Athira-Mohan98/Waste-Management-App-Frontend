import React from 'react'
import { FiLogOut } from "react-icons/fi";
import { Link } from 'react-router-dom';
import { useTheme } from "../../Components/ThemeContext";
import '../../../src/ToggleSwitch.css';

function AdminHeader() {
   const { theme, toggleTheme } = useTheme();

  return (
    <div className={`App ${theme}`} >
      <nav>
        <div className='flex justify-evenly text-white font-semibold bg-green-800 py-5 items-center text-xl '>
          <Link to={'/admin-home'}> <h2 className='px-5 flex'><img src="https://freesvg.org/img/eco_nuevo.png" alt="" height={20} width={30} />Ecoguardian</h2></Link>
          <Link to={'/admin-home'}> <div className="hover:text-lime-100">Home</div></Link>
          <Link to={'/admin-approval'}>   <div className="hover:text-lime-100">Approvals</div></Link>
          <Link to={'/admin-requests'}> <div className="hover:text-lime-100">Requests</div></Link>
          <Link to={'/admin-agents'}><div className="hover:text-lime-100">Agents</div></Link>
          <Link to={'/'}> <div className="flex px-1 gap-1">Logout<FiLogOut className='text-2xl' /></div></Link>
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

      <marquee behavior="" direction=""> <h1 className='text-green-600 font-semibold text-xl mt-3'>Welcome, Admin. Trim the clutter, tune the earth, and let nature bloom in harmony.</h1></marquee>
 
    </div>
  )
}

export default AdminHeader
