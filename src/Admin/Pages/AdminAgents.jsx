import React from 'react';
import AdminHeader from '../Components/AdminHeader';
import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Select, MenuItem
} from '@mui/material';

function AdminAgents() {

  const agents = [
    { id: 1, name: 'Anil Kumar', location: 'Kozhikode', status: 'Active' },
    { id: 2, name: 'Sheela Das', location: 'Kollam', status: 'Retiring Soon' },
    { id: 3, name: 'Krishna M.N', location: 'Ernakulam', status: 'Active' },
    { id: 4, name: 'Bindu M.J', location: 'Kasargod', status: 'Retiring Soon' },
  ];
  const applications = [
    {
      id: 1,
      name: "Suresh",
      phone: "9876543210",
      location: "Kakkanad",
      age: 50,
    },
  ];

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
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {agents.map((agent, index) => (
              <TableRow key={agent.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{agent.name}</TableCell>
                <TableCell>{agent.location}</TableCell>
                <TableCell sx={{ color: agent.status === 'Retiring Soon' ? 'red' : 'green' }}>{agent.status}</TableCell>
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
            {applications.map((item, index) => (
              <TableRow key={item.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.phone}</TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>{item.age}</TableCell>
                <TableCell><button className='border border-stone-300 bg-green-600 text-white px-3 py-2 me-3 mt-1 rounded shadow'>Approve</button> <button className='border border-stone-300 bg-red-600 text-white px-3 py-2 me-3 mt-1 rounded shadow items-center'>Reject</button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>}
      </TableContainer>

    </div>
  );
}

export default AdminAgents;
