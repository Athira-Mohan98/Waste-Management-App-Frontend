import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiLogOut } from "react-icons/fi";
import { useTheme } from "../../Components/ThemeContext";
import '../../../src/ToggleSwitch.css';
import { MdSettings } from "react-icons/md";
import { getAgentDetailsAPI } from '../../Services/allAPIs';
import { serverURL } from '../../Services/ServerUrl';
import { FaBell } from "react-icons/fa";
import { io } from 'socket.io-client';
import { ToastContainer, toast } from 'react-toastify'

const socket = io('http://localhost:3000');

function AgentHeader() {
    const { theme, toggleTheme } = useTheme()
    const [agentDetails, setAgentDetails] = useState({})
    const [token, setToken] = useState("")
    const [newReplies, setNewReplies] = useState([])

    useEffect(() => {
        const savedReplies = JSON.parse(sessionStorage.getItem("notifications")) || []
        setNewReplies(savedReplies);
        sessionStorage.removeItem("notifications")
    }, [])

    useEffect(() => {
        const agentToken = sessionStorage.getItem("token");
        const existingAgent = JSON.parse(sessionStorage.getItem("existingAgent"));

        if (agentToken) {
            setToken(agentToken);
            if (existingAgent) {
                setAgentDetails(existingAgent);
            }
        }

        const getAgentDetails = async () => {
            try {
                const reqHeaders = {
                    headers: {
                        Authorization: `Bearer ${agentToken}`
                    }
                };

                const result = await getAgentDetailsAPI(reqHeaders);
                if (result.status === 200) {
                    sessionStorage.setItem("existingAgent", JSON.stringify(result.data));
                    setAgentDetails(result.data);
                }
            } catch (error) {
                res.status(500).json(error)
            }
        };

        getAgentDetails();

    }, []);

    const handleLogout = () => {
  sessionStorage.clear()}

    useEffect(() => {
        const AgentEmail = JSON.parse(sessionStorage.getItem("existingAgent"))?.email;
        if (!AgentEmail) return

        socket.on(`reply-${AgentEmail}`, (message) => {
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
            socket.off(`reply-${AgentEmail}`);
        };
    }, []);


    return (
        <div className={`App ${theme}`}>
            <nav className={`py-4 shadow-md  ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-green-800 text-white'}`}>
                <div className='flex justify-between items-center px-7'>
                    <h2 className='flex items-center gap-2 text-2xl font-bold'>
                        <img src="https://freesvg.org/img/eco_nuevo.png" alt="logo" className='w-8 h-8' />
                        Ecoguardian
                    </h2>
                    <div className="flex gap-6 text-xl font-medium">
                        <div className="hover:text-lime-200 cursor-pointer">  <Link to={'/agent-home'}>Home</Link>  </div>
                        <div className="hover:text-lime-200 cursor-pointer"><Link to={'/agent-dashboard'}>Dashboard</Link></div>
                        <div className="hover:text-lime-200 cursor-pointer"><Link to={'/agent-pickup'}>Pickups</Link></div>
                        <Link to={'/agent-history'}><div className="hover:text-lime-100">History</div></Link>
                        <Link to={'/agent-settings'}><div className="hover:text-lime-100 text-2xl"><MdSettings /></div></Link>

                        {
                            token ? (
                                <img
                                    src={agentDetails?.profilephoto
                                        ? `${serverURL}/uploads/${agentDetails.profilephoto}`
                                        : "https://tse3.mm.bing.net/th/id/OIP.c2mXS1vyTvT_2W8KY7C31gAAAA?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3"}
                                    className="w-8 h-8 rounded-full object-cover"
                                    alt="Agent"
                                />
                            ) : (
                                "No photo"
                            )
                        }

                        <Link to="/" className="hover:text-lime-200 flex items-center gap-1">
                            <span className="flex items-center gap-1"> <button onClick={handleLogout} className='flex items-center gap-2'>Logout <FiLogOut className="text-xl" /></button> </span>
                        </Link>
                        <label className="switch">
                            <input type="checkbox" onChange={toggleTheme} checked={theme === 'dark'} />
                            <span className="slider round"></span>
                        </label>
                        <Link to='/agent-notification'><button className="relative" ><FaBell /> {newReplies.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
                                {newReplies.length}
                            </span>
                        )}
                        </button>
                        </Link>

                    </div>
                </div>

            </nav>
            <ToastContainer />
        </div>
    )
}

export default AgentHeader
