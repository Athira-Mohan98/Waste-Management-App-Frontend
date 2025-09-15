import React, { useEffect, useState } from 'react';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { FaUser, FaBell, FaTrash } from 'react-icons/fa';
import { FaAward } from "react-icons/fa6";
import { FaWallet } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { toast } from 'react-toastify';
import { getAllmyOrdersAPI, getUserDetailsAPI, UpdateProfileAPI } from '../../Services/allAPIs';
import { FiUpload } from "react-icons/fi";
import { serverURL } from '../../Services/ServerUrl';

function Settings() {

  const [showModal, setShowModal] = useState(false);
  const [myOrders, setMyOrders] = useState([])
  const [showOrders, setShowOrders] = useState(false)
  const [preview, setpreview] = useState("")
  const [token, setToken] = useState("");
  const [userDetails, setuserDetails] = useState({

    username: '',
    password: '',
    cpassword: '',
    profilephoto: ''
  });

  //to update profile photo

  const handlefile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setuserDetails({ ...userDetails, profilephoto: file });
      setpreview(URL.createObjectURL(file));
    }
  }

  useEffect(() => {
    const userToken = sessionStorage.getItem("token");
    const existingUser = JSON.parse(sessionStorage.getItem("existingUser"));

    if (userToken) {
      setToken(userToken);
      if (existingUser) {
        setuserDetails(existingUser);
      }
    }

    const getAgentDetails = async () => {
      try {
        const reqHeaders = {
          headers: {
            Authorization: `Bearer ${userToken}`
          }
        };
        const result = await getUserDetailsAPI(reqHeaders);
        if (result.status === 200) {
          sessionStorage.setItem("existingUser", JSON.stringify(result.data));
          setuserDetails(result.data);
        }
      } catch (error) {
        res.status(500).json(error)
      }
    };

    getAgentDetails()
  }, [])


  //to update profile and password
  const handleUpdate = async () => {
    console.log(userDetails);

    const { username, password, cpassword, profilephoto } = userDetails
    const token = sessionStorage.getItem('token')
    {
      if (password !== cpassword) {
        toast.error(" Password mismatch")
      } else {
        const reqheaders = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
        const reqBody = new FormData()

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
          const result = await UpdateProfileAPI(reqBody, reqheaders)
          console.log(result)
          if (result.status === 200) {
            toast.success("Profile updated successfully")
            setShowModal(false)
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))

          }
        } catch (error) {
          toast.error("Update failed")
        }
      }
    }
  }


  //to view myorders

  const getmyOrders = async () => {

    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await getAllmyOrdersAPI(reqheaders)
      if (result.status === 200) {
        console.log(result);
        setMyOrders(result.data)
      }
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    getmyOrders()
  }, [])


  return (
    <div>
      <Header />
      <div className="max-w-2xl mx-auto p-6 shadow-lg rounded-lg mt-10 mb-10 space-y-6 bg-gray-100 ">
        <h2 className="text-2xl font-bold text-green-700 text-center">Settings</h2>

        {/* Account Settings */}
        <div className="space-y-3 ">
          <h3 className="text-lg font-semibold text-gray-700">Account</h3>
          <div className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <FaUser className="text-green-600" />
              <span className='text-gray-700'>Update Profile</span>
            </div>
            <button onClick={() => setShowModal(true)} className="text-sm text-blue-600 hover:underline">Edit</button>
          </div>

          <div className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <FaShoppingCart className="text-green-600" />
              <span className='text-gray-700'>My Orders</span>
            </div>
            <button className="text-sm text-blue-600 hover:underline" onClick={() => setShowOrders(true)}>View</button>
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-700">Notifications</h3>
          <div className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <FaBell className="text-green-600" />
              <span className='text-gray-700'>Receive Notifications</span>
            </div>
            <input type="checkbox" className="toggle-checkbox" />
          </div>
        </div>

        {/* Delete Account */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border rounded hover:bg-red-50">
            <div className="flex items-center gap-3 text-red-600">
              <FaTrash />
              <span className='text-red-700'>Delete Account</span>
            </div>
            <button className="text-sm text-red-500 hover:underline">Delete</button>
          </div>
        </div>
      </div>
      <Footer />

      {/* --- Modal --- */}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-gray-300 bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md bg-gray-100">
            <h2 className="text-xl font-bold mb-4 text-green-700">Edit Profile</h2>
            <form className="space-y-4">

              {/* Profile Photo Upload */}
              <div className="flex flex-col items-center gap-3">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-24 h-24 rounded-full object-cover border-2 border-green-500" />
                ) : userDetails?.profilephoto && typeof userDetails.profilephoto === "string" ? (
                  <img src={`${serverURL}/uploads/${userDetails.profilephoto}`} alt="user" className="w-24 h-24 rounded-full object-cover border-2 border-green-500" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
                    <span>No Photo</span>
                  </div>
                )}

                <input type="file" id="profile" onChange={handlefile} className="hidden"/>
                <label htmlFor="profile" className="text-xl text-green-600 cursor-pointer hover:text-green-700"><FiUpload /></label>
              </div>


              <input type="text" name="username" placeholder="Username" className="w-full p-2 border rounded" value={userDetails.username} onChange={(e) => setuserDetails({ ...userDetails, username: e.target.value })} />
              <input type="password" name="password" placeholder="Password" className="w-full p-2 border rounded" value={userDetails.password} onChange={(e) => setuserDetails({ ...userDetails, password: e.target.value })} />
              <input type="password" name="cpassword" placeholder="Confirm Password" className="w-full p-2 border rounded" value={userDetails.cpassword} onChange={(e) => setuserDetails({ ...userDetails, cpassword: e.target.value })} />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                <button type="button" className="px-4 py-2 bg-green-600 text-white rounded" onClick={handleUpdate}> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* My Orders Modal */}
      {showOrders && (
        <div className="fixed inset-0 z-50  bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-green-700 text-center">My Orders</h2>

            {myOrders.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {myOrders.map((item, idx) => (
                  <div key={idx} className="border rounded-lg p-4 bg-gray-50 shadow-sm hover:shadow-md transition">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">{item.itemName}</h3>
                      <span className="text-sm text-green-600 font-medium">₹{item.price}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p><strong>Date:</strong> {new Date(item.date).toLocaleString()}</p>
                      <p><strong>Quantity:</strong> 1 kg</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">No orders yet</p>
            )}

            <div className="flex justify-end mt-6">
              <button
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded"
                onClick={() => setShowOrders(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Settings;
