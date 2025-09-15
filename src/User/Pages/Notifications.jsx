import React, { useState, useEffect } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { DeleteMessageRequestAPI, getUserReplyAPI } from "../../Services/allAPIs";
import { Card, CardContent } from "@mui/material";
import { MdDelete } from "react-icons/md";
import { ToastContainer, toast } from 'react-toastify';

function Notifications() {
    const [replies, setReplies] = useState([]);

    // get replies
    const getReply = async () => {
        try {
            const token = sessionStorage.getItem("token");
            const reqHeader = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };
            const result = await getUserReplyAPI(reqHeader);
            setReplies(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    // Delete reply
    const handleDelete = async (id) => {
        try {
            const token = sessionStorage.getItem("token");
            const reqheaders = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }

            const result = await DeleteMessageRequestAPI(id, reqheaders);
            console.log(result);

            if (result.status === 200) {
                toast.success("Message deleted successfully",
                    {
                        position: "top-center",
                        autoClose: 2000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                    })
                getReply()
            }
        } catch (error) {
            toast.error("Error deleting message",
                  {
                        position: "top-center",
                        autoClose: 2000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                    })
        }
    }

    useEffect(() => {
  getReply()
}, [])

useEffect(() => {
  if (replies.length > 0) {
    sessionStorage.setItem("notifications", JSON.stringify([]));
  }
}, [replies]);

    return (
        <div>
            <Header />
            <h2 className="text-xl font-bold mb-4 text-center mt-3">Notifications</h2>
            <div className="p-4 flex justify-center">

                {replies.length > 0 ? (
                    replies.map((reply) => (
                        <Card key={reply._id} className="mb-3 shadow-md w-1/2">
                            <CardContent>
                                <p className="font-medium">{reply.response}</p>
                                <p className="text-sm text-gray-500">
                                    Received on: {new Date(reply.createdAt).toLocaleString()}
                                </p>
                                <div className="flex justify-end "><button
                                    className=" text-red-600 text-2xl"
                                    onClick={() => handleDelete(reply._id)}
                                >
                                    <MdDelete />
                                </button></div>

                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <p>No notifications yet.</p>
                )}
            </div>
            <Footer />
            <ToastContainer />
        </div>
    );
}

export default Notifications;
