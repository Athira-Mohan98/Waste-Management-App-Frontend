import React, { useState } from 'react';
import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography} from '@mui/material';
import AdminHeader from '../Components/AdminHeader'


const suggestions = [
  { id: 1, name: "Anu", message: "Please add more pickup slots.", email:"anu@gmail.com", Response:""},
  { id: 2, name: "Rahul", message: "Consider rewarding frequent users.",email:"rahul@gmail.com",Response:"" },
];

const issues = [
  { id: 1, name: "Divya", problem: "My pickup was missed twice.",email:"divya@gmail.com", Response:"" },
  { id: 2, name: "Manu", problem: "Unable to update my address.",email:"manu@gmail.com", Response:"" },
];

function AdminRequests() {
  return (
    <div>
      <AdminHeader/>
      
    <div style={{ padding: 20 }}>
      <Typography variant="h5" gutterBottom className='text-blue-600 text-center'>Suggestions</Typography>
      <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow className='border border-stone-300 bg-stone-100 shadow'>
              <TableCell>No.</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Suggestion</TableCell>
               <TableCell>Email id</TableCell>
                <TableCell>Send a response</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {suggestions.map((item, index) => (
              <TableRow key={item.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.message}</TableCell>
                      <TableCell>{item.email}</TableCell>
                        <TableCell><button className='bg-green-300 px-3 rounded shadow py-2'>Reply</button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="h5" gutterBottom className='text-red-600 text-center pt-4'>Issues Reported</Typography>
      <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow className='border border-stone-300 bg-stone-100 shadow'>
              <TableCell>No.</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Issue</TableCell>
                <TableCell>Email id</TableCell>
                        <TableCell>Send a Response</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {issues.map((item, index) => (
              <TableRow key={item.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.problem}</TableCell>
                  <TableCell>{item.email}</TableCell>
                    <TableCell><button className='bg-green-300 px-3 rounded shadow py-2'>Reply</button></TableCell>
                                     
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      
    </div>
    </div>
  );
}

export default AdminRequests;
