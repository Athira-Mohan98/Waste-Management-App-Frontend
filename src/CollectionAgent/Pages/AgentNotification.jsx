import React, { useState, useEffect } from "react";
import AgentHeader from "../Components/AgentHeader";
import AgentFooter from "../Components/AgentFooter";
import { getAgentReplyAPI, DeleteAgentMessageAPI } from "../../Services/allAPIs";
import { Card, CardContent } from "@mui/material";
import { MdDelete } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";

function AgentNotification() {
  const [replies, setReplies] = useState([])

  // get agent replies

  const getReply = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const reqHeader = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      const result = await getAgentReplyAPI(reqHeader);
      setReplies(result.data);
    } catch (error) {
      res.status(500).json(error)
    }
  }

  // Delete agent reply
  const handleDelete = async (id) => {
    try {
      const token = sessionStorage.getItem("token");
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const result = await DeleteAgentMessageAPI(id, reqheaders);

      if (result.status === 200) {
        toast.success("Message deleted successfully", {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
        });
        getReply();
      }
    } catch (error) {
      toast.error("Error deleting message", {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  useEffect(() => {
    getReply();
  }, []);

  return (
    <div>
      <AgentHeader />
      <h2 className="text-xl font-bold mb-4 text-center mt-3">Agent Notifications</h2>
      <div className="p-4 flex flex-wrap items-center gap-4 px-35">
        {replies.length > 0 ? (
          replies.map((reply) => (
            <Card key={reply._id} className="w-full max-w-xl shadow-md">
              <CardContent>
                <p className="font-medium text-lg mb-2">{reply.response}</p>
                <p className="text-sm text-gray-500 mb-2">
                  Received on: {new Date(reply.createdAt).toLocaleString()}
                </p>
                <div className="flex justify-end">
                  <button className="text-red-600 text-2xl hover:text-red-800" onClick={() => handleDelete(reply._id)}>
                    <MdDelete />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center">
          <p className="text-gray-600">No notifications yet.</p></div>
        )}
      </div>
      <AgentFooter />
      <ToastContainer />
    </div>
  );
}

export default AgentNotification;
