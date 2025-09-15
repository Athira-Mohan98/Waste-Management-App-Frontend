import React, { useEffect, useState } from 'react'
import AgentHeader from '../Components/AgentHeader'
import AgentFooter from '../Components/AgentFooter';
import { getAgentDetailsAPI, UpdateAgentProfileAPI } from '../../Services/allAPIs';
import { ToastContainer, toast } from 'react-toastify';
import { FiUpload } from "react-icons/fi";
import { serverURL } from '../../Services/ServerUrl';


function AgentSettings() {
  const [preview, setPreview] = useState('');
  const [token, setToken] = useState("");

  const [agentDetails, setAgentDetails] = useState({
    username: '',
    password: '',
    cpassword: '',
    profilephoto: ''
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAgentDetails({ ...agentDetails, profilephoto: file });
      setPreview(URL.createObjectURL(file));
    }
  };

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

    getAgentDetails()
  }, [])



  const handleUpdate = async () => {
    const { username, password, cpassword, profilephoto } = agentDetails;
    const token = sessionStorage.getItem("token");

    if (password !== cpassword) {
      toast.error("Password mismatch");
    } else {
      const reqHeaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const reqBody = new FormData();
      if (username) {
        reqBody.append('username', username);
      }

      if (password) {
        reqBody.append('password', password);
      }

      if (profilephoto) {
        reqBody.append('profilephoto', profilephoto);
      }
      try {
        const result = await UpdateAgentProfileAPI(reqBody, reqHeaders);
        if (result.status === 200) {
          toast.success("Agent profile updated successfully");
          sessionStorage.setItem("existingAgent", JSON.stringify(result.data));
        }
      } catch (error) {
        toast.error("Update failed");
        console.error(error);
      }
    }


  }
  return (
    <div>
      <AgentHeader />

      <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg space-y-6">
        <h2 className="text-2xl font-bold text-green-700 text-center">Agent Settings</h2>

        <div className="flex flex-col items-center gap-3">
          {preview ? (
            <img src={preview} alt="Preview" className="w-24 h-24 rounded-full object-cover border-2 border-green-500"
            />
          ) : agentDetails?.profilephoto && typeof agentDetails.profilephoto === "string" ? (
            <img
              src={`${serverURL}/uploads/${agentDetails.profilephoto}`}
              alt="Agent"
              className="w-24 h-24 rounded-full object-cover border-2 border-green-500"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
              <span>No Photo</span>
            </div>
          )}

          <input type="file" id="profile" onChange={handleFileChange} className="hidden"/>
          <label htmlFor="profile" className="text-xl text-green-600 cursor-pointer hover:text-green-700">
            <FiUpload />
          </label>
        </div>

        <input type="text" placeholder="Username" className="w-full p-2 border rounded" value={agentDetails.username || ""} onChange={(e) => setAgentDetails({ ...agentDetails, username: e.target.value })} />
        <input type="password" placeholder="New Password" className="w-full p-2 border rounded" value={agentDetails.password} onChange={(e) => setAgentDetails({ ...agentDetails, password: e.target.value })} />
        <input type="password" placeholder="Confirm Password" className="w-full p-2 border rounded" value={agentDetails.cpassword} onChange={(e) => setAgentDetails({ ...agentDetails, cpassword: e.target.value })} />
        <div className='flex gap-x-4 justify-center'>
          <button className="w-25 py-2 bg-green-600 text-white rounded hover:bg-green-700 " onClick={handleUpdate}>Save Changes </button>
        </div>

      </div>

      <AgentFooter />
      <ToastContainer />

    </div>
  )
}

export default AgentSettings
