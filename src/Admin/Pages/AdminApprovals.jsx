import React, { useState, useEffect } from 'react';
import AdminHeader from '../Components/AdminHeader';
import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Typography, Modal} from '@mui/material';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import AdminFooter from '../Components/AdminFooter';
import { GetPendingsAPI } from '../../Services/allAPIs';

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

  // Modal
  const [open, setOpen] = useState(false)
  const handleOpen = (address, wasteType) => {
    setOpen(true)
    setAddress(address)
    setWasteType(wasteType)
  }
  const handleClose = () => setOpen(false)

  // Store state values
  const [address, setAddress] = useState("")
  const [wasteType, setWasteType] = useState("")
  const [username, setUsername] = useState("")
  const [date, setDate] = useState("")
  const [phone, setPhone] = useState("")
  const [requests, setRequests] = useState([])

  // Pagination
  const [page, setPage] = useState(1);
  const limit = 6;

  const handleChange = (event, value) => {
    setPage(value);
  }

  const totalPages = Math.ceil(requests.length / limit);
  const Pages = requests.slice((page - 1) * limit, page * limit)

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
      res.status(500).json(error)
    }
  }

  useEffect(() => {
    getPendingPickups()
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
            <select className="border rounded px-3 py-1 text-gray-700">
              <option>Select Agent</option>
              <option>Ajayan</option>
              <option>Deepu</option>
              <option>Shantha</option>
              <option>Sudeep</option>
            </select>
            <div className="flex gap-3 mt-2">
              <button className="flex-1 bg-green-600 text-white rounded py-1 hover:bg-green-700">Approve</button>
              <button className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700">Reject</button>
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
              <TableCell>UserName</TableCell>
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
                  <button onClick={() => handleOpen(req.address, req.wasteType)} className="bg-orange-400 text-white px-3 py-1 rounded hover:bg-orange-500">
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
    </div>
  )
}

export default AdminApprovals;
