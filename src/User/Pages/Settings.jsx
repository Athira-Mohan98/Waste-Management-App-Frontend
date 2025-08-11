import React, { useState } from 'react';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { FaUser, FaBell, FaLock, FaTrash } from 'react-icons/fa';
import { FaAward } from "react-icons/fa6";
import { FaWallet } from "react-icons/fa";
import { toast } from 'react-toastify';
import { UpdateProfileAPI } from '../../Services/allAPIs';

function Settings() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({

    username: '',
    email: '',
    profilephoto: ''
  });


  //to update profile
  const handleSubmit = async (e) => {

    try {
      const token = sessionStorage.getItem("token");

      const reqHeaders = {
        headers:{
        Authorization: `Bearer ${token}`
        }
      }

      const reqBody = {
        username: formData.username,
        email: formData.email,
        profilephoto: formData.profilephoto,

      }
      console.log(reqBody);
      

      const result = await UpdateProfileAPI(reqBody, reqHeaders);
      console.log(result);
      
     
      if (result.status === 200) {
        toast.success("Profile updated successfully!");
        setShowModal(false);
      } else {
        toast.error("Update failed. Try again.");
      }
    } catch (error) {

      toast.error("Something went wrong.Try again later");
    }
  };

  return (
    <div>
      <Header />
      <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 mb-10 space-y-6">
        <h2 className="text-2xl font-bold text-green-700">Settings</h2>

        {/* Account Settings */}
        <div className="space-y-3">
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
              <FaLock className="text-green-600" />
              <span className='text-gray-700'>Change Password</span>
            </div>
            <button className="text-sm text-blue-600 hover:underline">Change</button>
          </div>
        </div>

        {/* Rewards & Wallet */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-700">Rewards</h3>
          <div className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <FaAward className="text-green-600" />
              <span className='text-gray-700'>View Rewards</span>
            </div>
            <button className="text-sm text-blue-600 hover:underline">View details</button>
          </div>

          <div className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <FaWallet className="text-green-600" />
              <span className='text-gray-700'>Add to Wallet</span>
            </div>
            <button className="text-sm text-blue-600 hover:underline">Add money</button>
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
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-green-700">Edit Profile</h2>
            <form className="space-y-4">
              <input type="text" name="username" placeholder="Username" className="w-full p-2 border rounded" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
              <input type="email" name="email" placeholder="Email" className="w-full p-2 border rounded" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              <input type="text" name="profilephoto" placeholder="Profile Photo URL" className="w-full p-2 border rounded" value={formData.profilephoto} onChange={(e) => setFormData({ ...formData, profilephoto: e.target.value })} />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                <button type="button" className="px-4 py-2 bg-green-600 text-white rounded" onClick={handleSubmit}>Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;
