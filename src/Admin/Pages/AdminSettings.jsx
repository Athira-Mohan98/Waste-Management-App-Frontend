import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminFooter from '../Components/AdminFooter'
import { ToastContainer, toast } from 'react-toastify';
import { getAdminDetailsAPI, UpdateAdminProfileAPI } from '../../Services/allAPIs';
import { FiUpload } from "react-icons/fi";
import { serverURL } from '../../Services/ServerUrl';


function AdminSettings() {
    const [preview, setPreview] = useState('');
    const [token, setToken] = useState("");
    const [adminDetails, setAdminDetails] = useState({
        username: '',
        password: '',
        cpassword: '',
        profilephoto: ''
    });

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAdminDetails({ ...adminDetails, profilephoto: file });
            setPreview(URL.createObjectURL(file));
        }
    };

    useEffect(() => {
        const adminToken = sessionStorage.getItem("token");
        const existingAdmin = JSON.parse(sessionStorage.getItem("existingAdmin"));

        if (adminToken) {
            setToken(adminToken);
            if (existingAdmin) {
                setAdminDetails(existingAdmin);
            }
        }

        const getAdminDetails = async () => {
            try {
                const reqHeaders = {
                    headers: {
                        Authorization: `Bearer ${adminToken}`
                    }
                };
                const result = await getAdminDetailsAPI(reqHeaders);
                if (result.status === 200) {
                    sessionStorage.setItem("existingAdmin", JSON.stringify(result.data));
                    setAdminDetails(result.data);
                }
            } catch (error) {
                res.status(500).json(error)
            }
        };

        getAdminDetails()
    }, []);


    const handleUpdate = async () => {
        const { username, password, cpassword, profilephoto } = adminDetails;
        const token = sessionStorage.getItem('token');

        if (password !== cpassword) {
            toast.error('Password mismatch')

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
                const result = await UpdateAdminProfileAPI(reqBody, reqHeaders);
                if (result.status === 200) {
                    toast.success('Admin profile updated successfully');
                    sessionStorage.setItem('adminUser', JSON.stringify(result.data));
                }
            } catch (error) {
                toast.error('Update failed');
            }
        }


    };
    return (
        <div>
            <AdminHeader />
            <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg space-y-6">
                <h2 className="text-2xl font-bold text-green-700 text-center">Admin Settings</h2>

                <div className="flex flex-col items-center gap-3">
                    {preview ? (
                        <img src={preview} alt="Preview" className="w-24 h-24 rounded-full object-cover border-2 border-green-500" />
                    )
                        :

                        adminDetails?.profilephoto && typeof adminDetails.profilephoto === "string" ? (

                            <img src={`${serverURL}/uploads/${adminDetails.profilephoto}`} alt="admin" className="w-24 h-24 rounded-full object-cover border-2 border-green-500" />
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
                                <span>No Photo</span>
                            </div>
                        )}

                    <input type="file" id="profile" onChange={handleFileChange} className="hidden" />
                    <label htmlFor="profile" className="text-xl text-green-600 cursor-pointer hover:text-green-700"><FiUpload /></label>
                </div>
                <input type="text" placeholder="Username" className="w-full p-2 border rounded" value={adminDetails.username || ""} onChange={(e) => setAdminDetails({ ...adminDetails, username: e.target.value })} />
                <input type="password" placeholder="New Password" className="w-full p-2 border rounded" value={adminDetails.password || ""} onChange={(e) => setAdminDetails({ ...adminDetails, password: e.target.value })} />
                <input type="password" placeholder="Confirm Password" className="w-full p-2 border rounded" value={adminDetails.cpassword || ""} onChange={(e) => setAdminDetails({ ...adminDetails, cpassword: e.target.value })} />
                <button className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700" onClick={handleUpdate}>Save Changes</button>
            </div>
            <AdminFooter />
            <ToastContainer />
        </div>
    )
}

export default AdminSettings
