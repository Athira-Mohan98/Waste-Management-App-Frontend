import React from 'react'
import { Link } from 'react-router-dom'
import { FiLogOut } from "react-icons/fi";
import { useTheme } from "../../Components/ThemeContext";
import '../../../src/ToggleSwitch.css';

function AgentHeader() {
  const { theme, toggleTheme } = useTheme();
    return (
        <div className={`App ${theme}`}>
            <nav className="bg-green-800 text-white py-4 shadow-md">
                <div className='flex justify-between items-center px-7'>
                    <h2 className='flex items-center gap-2 text-2xl font-bold'>
                        <img src="https://freesvg.org/img/eco_nuevo.png" alt="logo" className='w-8 h-8' />
                        Ecoguardian
                    </h2>
                    <div className="flex gap-6 text-xl font-medium">
                        <div className="hover:text-lime-200 cursor-pointer">  <Link to={'/agent-home'}>Home</Link>  </div>
                        <div className="hover:text-lime-200 cursor-pointer"><Link to={'/agent-dashboard'}>Dashboard</Link></div>
                        <div className="hover:text-lime-200 cursor-pointer"><Link to={'/agent-pickup'}>Pickups</Link></div>
                        <Link to="/" className="hover:text-lime-200 flex items-center gap-1">
                            <span className="flex items-center gap-1">
                                Logout
                                <FiLogOut className="text-xl" />
                            </span>
                        </Link>
                    <label className="switch">
            <input
              type="checkbox"
              onChange={toggleTheme}
              checked={theme === 'dark'}
            />
            <span className="slider round"></span>
          </label>
                    </div>
                </div>
                
            </nav>
        </div>
    )
}

export default AgentHeader
