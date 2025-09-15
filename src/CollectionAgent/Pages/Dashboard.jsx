import React, { useState, useEffect, useMemo } from 'react';
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import AgentFooter from '../Components/AgentFooter';
import AgentHeader from '../Components/AgentHeader';
import { GetAgentPendingPickupsAPI } from '../../Services/allAPIs';
import { toast } from 'react-toastify';
import { Typography } from '@mui/material';

function AgentDashboard() {
  const [requests, setRequests] = useState([]);

  // get pickups
  const getPendingAgentPickups = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await GetAgentPendingPickupsAPI(reqheaders);
      if (result.status === 200) 
        setRequests(result.data);
    } catch (error) {
      toast.error("Failed to get pending pickups");
    }
  };

  useEffect(() => {
    getPendingAgentPickups();
  }, []);

 const columns = useMemo(() => {
  return [
    {
      field: 'username',
      headerName: 'Name',
      flex: 1,
      renderHeader:()=>(<Typography fontWeight="bold" color="success">Name</Typography>),
      renderCell: (params) => <Typography sx={{ py: 2 }}>{params.value}</Typography>,
    },
    {
      field: 'address',
      headerName: 'Address',
      flex: 2,
        renderHeader:()=>(<Typography fontWeight="bold" color="success">Address</Typography>),
      renderCell: (params) => <Typography sx={{ py: 2 }}>{params.value}</Typography>,
    },
     {
      field: 'date',
      headerName: 'Pickup Date',
      flex: 1,
      renderHeader:()=>(<Typography fontWeight="bold" color="success">Pickup Date</Typography>),
      renderCell: (params) => <Typography sx={{ py: 2 }}>{params.value}</Typography>,
    },
    
     {
      field: 'timeSlot',
      headerName: 'Pickup Time',
      flex: 1,
      renderHeader:()=>(<Typography fontWeight="bold" color="success">Pickup Time</Typography>),
      renderCell: (params) => <Typography sx={{ py: 2 }}>{params.value}</Typography>,
    },
    
    {
      field: 'phone',
      headerName: 'Phone',
      flex: 1,
        renderHeader:()=>(<Typography fontWeight="bold" color="success">Phone</Typography>),
      renderCell: (params) => <Typography sx={{ py: 2 }}>{params.value}</Typography>,
    },
    {
      field: 'wasteType',
      headerName: 'Waste Type',
      flex: 1,
        renderHeader:()=>(<Typography fontWeight="bold" color="success">Waste Type</Typography>),
      renderCell: (params) => <Typography sx={{ py: 2 }}>{params.value}</Typography>,
    },
   
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderHeader:()=>(<Typography fontWeight="bold" color="success">Status</Typography>),
      renderCell: (params) => {
        const status = params.value;
        let color = 'text.secondary'; 
        if (status === 'Pending') color = 'warning.main';
        else if (status === 'completed') color = 'success.main';

        return (
          <Typography fontWeight="semibold" color={color} sx={{ py: 2 }}>
            {status}
          </Typography>
        );
      },
    },
  ];
}, []);

  const rows = requests.map((item, index) => ({ id: index, ...item }))

  return (
    <div className="p-4 min-h-screen bg-gray-100">
      <AgentHeader />

      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h3 className="text-2xl font-semibold text-gray-600 mb-3 text-center">All Pickups</h3>

        {requests.length > 0 ? (
          <Box sx={{ height: 350, width: '100%' }}>
            <DataGrid
              rows={rows}
              columns={columns}
              pageSize={10}
              rowsPerPageOptions={[10, 25, 50]}
              disableColumnSelector
              disableDensitySelector
            />
          </Box>
        ) : (
          <div className="p-4 bg-gray-50 text-gray-500 text-center rounded-lg shadow-sm">
            No pickups found.
          </div>
        )}

      </div>

      <AgentFooter />
    </div>
  );
}

export default AgentDashboard;
