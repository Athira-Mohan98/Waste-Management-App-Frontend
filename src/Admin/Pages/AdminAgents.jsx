import React, { useEffect, useState } from 'react';
import AdminHeader from '../Components/AdminHeader';
import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography} from '@mui/material';
import AdminFooter from '../Components/AdminFooter';
import { adminApprovedAgentAPI, adminEditAgentAPI, adminRejectAgentAPI, DeleteAgentRequestAPI, getActiveAgentsAPI, GetAgentApplicationAPI } from '../../Services/allAPIs';
import { ToastContainer, toast } from 'react-toastify';
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import Modal from '@mui/material/Modal';


function AdminAgents() {

  const [agent, setagent] = useState([])
  const [selectedAgents, setSelectedAgents] = useState([])

  //modal
  const [open, setOpen] = useState(false);
  const [editingAgent, setEditingAgent] = useState(null);
  const handleOpenModal = (agent) => {
    setEditingAgent(agent);
    setOpen(true);
  };
  const handleClose = () => setOpen(false)


  const getAgents = async () => {

    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await GetAgentApplicationAPI(reqheaders)
      console.log(result);
      if (result.status === 200) {
        setagent(result.data)
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleApprove = async (data) => {

    const token = sessionStorage.getItem('token');

    const reqHeader = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
    try {
      const result = await adminApprovedAgentAPI(data, reqHeader)
      console.log(result);
      if (result.status === 200) {
        toast.success("Agent approved");
        getAgents()
        getActiveAgents()
      } else {
        toast.error("Approval failed");
      }
    } catch (error) {
      toast.error("Error approving agent");
    }
  };

  const handleReject = async (agent) => {

    const reason = prompt('Reason for rejection?')

    if (!reason) {
      toast.error("Please enter the reason");
    } else {
      try {
        const token = sessionStorage.getItem('token');
        const reqHeader = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        const result = await adminRejectAgentAPI({ _id: agent._id, reason }, reqHeader);
        console.log(result);

        if (result.status == 200) {
          toast.success("Agent rejected");
          getAgents()
        } else {
          toast.error("Rejection failed");
        }
      } catch (err) {
        toast.error("Error rejecting agent");
      }
    }
  };


  const getActiveAgents = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await getActiveAgentsAPI(reqheaders);
      if (result.status === 200) {
        setSelectedAgents(result.data)
      }
    } catch (error) {
      console.error(error);
    }
  };


  const handleDeleteagent = async (id) => {
    try {
      const token = sessionStorage.getItem('token')

      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }

      const result = await DeleteAgentRequestAPI(id, reqheaders)
      if (result.status === 200) {
        toast.success("Agent deleted successfully")
        getActiveAgents()

      }
    } catch (error) {
      toast.error("Error deleting pickup");
    }
  }

  const handleUpdate = async (agent) => {

    try {
      const token = sessionStorage.getItem('token')

      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const reqBody = {
        _id: editingAgent._id,
        name: editingAgent.name,
        city: editingAgent.city,
        age: editingAgent.age,
        status: editingAgent.status
      };

      const result = await adminEditAgentAPI(reqBody, reqheaders)
      if (result.status === 200) {
        toast.success("Agent updated successfully");
        setOpen(false)
        getActiveAgents()
      }
      if (editingAgent.status.toLowerCase() == "retired") {
        toast.info("Agent marked as retired – removed from agent active list");
      }
    }

    catch (error) {
      res.status(500).json(error)
    }
  }

  useEffect(() => {
    getAgents()
    getActiveAgents()
  }, [])

  return (
    <div>
      <AdminHeader />

      <Typography variant="h5" className="text-green-600 text-center pt-8 pb-6">
        Agent Management
      </Typography>

      <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: 'auto' }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
            <TableRow>
              <TableCell>No.</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Remove</TableCell>
              <TableCell>Edit</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {selectedAgents.map((agent, index) => (
              <TableRow key={agent.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{agent.name}</TableCell>
                <TableCell>{agent.city}</TableCell>
                <TableCell>{agent.age}</TableCell>
                <TableCell sx={{ color: agent.status === 'Retired' ? 'red' : 'green' }}>
                  {agent.status}
                </TableCell>
                <TableCell><button onClick={() => handleDeleteagent(agent._id)}><MdDelete className='text-red-500 text-xl' /></button></TableCell>
                <TableCell>
                  <button onClick={() => handleOpenModal(agent)}>
                    <FaEdit className='text-xl text-blue-500' />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>


      <Typography variant="h5" gutterBottom className='text-green-600 text-center pt-10'>New Agent Applications</Typography>
      <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: 'auto' }}>
        {<Table>
          <TableHead>
            <TableRow className='border border-stone-300 bg-stone-200 shadow'>
              <TableCell>No.</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Approve/Reject</TableCell>

            </TableRow>
          </TableHead>
          <TableBody>
            {agent.length > 0 ? (
              agent.map((item, index) => (
                <TableRow key={item._id || item.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.city}</TableCell>
                  <TableCell>{item.age}</TableCell>
                  <TableCell>
                    <button className="border border-stone-300 bg-green-600 text-white px-3 py-2 me-3 mt-1 rounded shadow"
                      onClick={() => handleApprove(item)}>Approve</button>
                    <button className="border border-stone-300 bg-red-600 text-white px-3 py-2 me-3 mt-1 rounded shadow"
                      onClick={() => handleReject(item)}> Reject</button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} style={{ textAlign: 'center', color: 'red' }}>
                  No new agent requests
                </TableCell>
              </TableRow>
            )}
          </TableBody>

        </Table>}
      </TableContainer>
      <Modal open={open} onClose={handleClose}>
        <div className="p-6 bg-white rounded-lg shadow-lg mx-auto my-20 max-w-sm">
          <h2 className="text-lg font-bold mb-4">Edit Agent</h2>
          <input type="text" value={editingAgent?.name || ""} onChange={(e) => setEditingAgent({ ...editingAgent, name: e.target.value })} placeholder="Name" className="border p-2 mb-2 w-full" />
          <input type="text" value={editingAgent?.city || ""} onChange={(e) => setEditingAgent({ ...editingAgent, city: e.target.value })} placeholder="Location" className="border p-2 mb-2 w-full" />
          <input type="number" value={editingAgent?.age || ""} onChange={(e) => setEditingAgent({ ...editingAgent, age: e.target.value })} placeholder="Age" className="border p-2 mb-2 w-full" />
          <input type="text" value={editingAgent?.status || ""} onChange={(e) => setEditingAgent({ ...editingAgent, status: e.target.value })} placeholder="Status" className="border p-2 mb-4 w-full" />
          <button onClick={handleUpdate} className="bg-green-600 text-white px-4 py-2 rounded">Save</button>
        </div>
      </Modal>
      <AdminFooter />
      <ToastContainer />
    </div>
  );
}

export default AdminAgents;
