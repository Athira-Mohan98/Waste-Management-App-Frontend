import React, { useState, useEffect } from 'react';
import AdminHeader from '../Components/AdminHeader';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Typography, Modal } from '@mui/material';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import AdminFooter from '../Components/AdminFooter';
import { AdminApprovalpickupsAPI, getActiveAgentsAPI, GetPendingsAPI } from '../../Services/allAPIs';
import Swal from 'sweetalert2';
import { ToastContainer, toast } from 'react-toastify';

//modal
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#f9fafb',
  borderRadius: '10px',
  boxShadow: 24,
  p: 4,
};

function AdminApprovals() {

  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [address, setAddress] = useState('');
  const [wasteType, setWasteType] = useState('');
  const [selectAgent, setSelectAgent] = useState('');
  const [requests, setRequests] = useState([]);
  const [agents, setAgents] = useState([])

  //pagination
  const [page, setPage] = useState(1);
  const limit = 6;

  const handleOpen = (id, address, wasteType) => {
    setSelectedId(id);
    setAddress(address);
    setWasteType(wasteType);
    setSelectAgent('');
    setOpen(true);
  };
  const handleClose = () => setOpen(false);


  const handleChange = (event, value) => {
    setPage(value);
  }
  const NewRequests = requests.filter(req => req.username && req.address && req.phone && req.date && req.wasteType)
  const totalPages = Math.ceil(NewRequests.length / limit);
  const Pages = NewRequests.slice((page - 1) * limit, page * limit)

  const getPendingPickups = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await GetPendingsAPI(reqheaders)
      console.log(result);
      if (result.status === 200) {
        setRequests(result.data)
      }
    } catch (error) {
      toast.error("Failed to get pending requests")
    }
  }

  const handleApproval = async (id) => {

    if (!selectAgent) {
      toast.error('Please select an agent before approval', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      })
    } else {
      try {
        const token = sessionStorage.getItem('token');
        const reqheaders = {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }

        const result = await AdminApprovalpickupsAPI(id, { agent: selectAgent }, reqheaders);
        console.log(result);

        if (result.status == 200) {
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: 'Request successfully approved!',
            timer: 2000,
            showConfirmButton: true,
          });
          getPendingPickups();
          setOpen(false);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Approval failed',
          });
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Something went wrong',
        });
      }
    }
  };

  const getActiveAgents = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: { Authorization: `Bearer ${token}` }
      };
      const result = await getActiveAgentsAPI(reqheaders);
      if (result.status === 200) {
        setAgents(result.data)
      }
    } catch (error) {
      console.error( error);
    }
  };

  useEffect(() => {
    getPendingPickups()
    getActiveAgents()
  }, [])

  return (
    <div>

      {/* Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h6" className="text-green-700 font-semibold mb-2">
            Approve Request
          </Typography>
          <form className="flex flex-col gap-3">
            <input type="text" placeholder="Address" className="border rounded px-3 py-1 focus:outline-green-600" value={address} onChange={(e) => setAddress(e.target.value)} />
            <input type="text" placeholder="Waste Type" className="border rounded px-3 py-1 focus:outline-green-600" value={wasteType} onChange={(e) => setWasteType(e.target.value)} />
            <select className="border rounded px-3 py-1 text-gray-700" onChange={(e) => setSelectAgent(e.target.value)} value={selectAgent}>
              <option value="">Select Agent</option>
              {agents.map((agent) => (<option key={agent._id} value={agent._id}>{agent.name} </option>))}
            </select>
            <div className="flex gap-3 mt-2">
              <button type="button" className="flex-1 bg-green-600 text-white rounded py-1 hover:bg-green-700" onClick={() => handleApproval(selectedId)}>Approve</button>
              <button type="button" className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700">Reject</button>
            </div>
          </form>
        </Box>
      </Modal>

      {/* Main Page */}
      <AdminHeader />
      <h3 className="text-center text-lg mt-4 text-green-700 font-medium">
        Approve the request & assign agent from below :
      </h3>

      <TableContainer component={Paper} sx={{ maxWidth: 900, margin: 'auto', marginTop: 4 }}>
        <Table>
          <TableHead className="bg-green-100">
            <TableRow>
              <TableCell>No.</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Waste Type</TableCell>
              <TableCell>Status</TableCell>

            </TableRow>
          </TableHead>
          <TableBody>
            {Pages.map((req, index) => (
              <TableRow key={req._id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{req.username}</TableCell>
                <TableCell>{req.address}</TableCell>
                <TableCell>{req.phone}</TableCell>
                <TableCell>{req.date}</TableCell>
                <TableCell>{req.wasteType}</TableCell>
                <TableCell>
                  <button type="button" onClick={() => handleOpen(req._id, req.address, req.wasteType)} className="bg-orange-400 text-white px-3 py-1 rounded hover:bg-orange-500">
                    {req.status}
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Stack spacing={2} className="flex justify-between">
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <Pagination count={totalPages} page={page} onChange={handleChange} color="primary" />
          </div>
        )}
      </Stack>
      <AdminFooter />
      <ToastContainer />
    </div>
  )
}

export default AdminApprovals;
