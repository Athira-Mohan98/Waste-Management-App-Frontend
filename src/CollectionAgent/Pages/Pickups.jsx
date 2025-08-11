import React, { useState } from 'react';
import AgentFooter from '../Components/AgentFooter';
import AgentHeader from '../Components/AgentHeader';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

function AgentPickups() {
  const [page, setPage] = useState(1);
  const limit = 3; // Showing 3 pickups per page

  const pickups = [
    { name: 'John', location: 'MG Road', type: 'Organic', status: 'Pending' },
    { name: 'Fathima', location: 'Kaloor', type: 'Plastic', status: 'Completed' },
    { name: 'Rohith', location: 'Edappally', type: 'E-Waste', status: 'Pending' },
    { name: 'Meera', location: 'Kakkanad', type: 'Metal', status: 'Completed' },
    { name: 'Ajay', location: 'Vyttila', type: 'Glass', status: 'Pending' },
    { name: 'Anu', location: 'Thrikkakara', type: 'Organic', status: 'Completed' },
  ];

  const totalPages = Math.ceil(pickups.length / limit);

  const handleChange = (event, value) => {
    setPage(value);
  };

  // Slice the array to show only items for the current page
  const currentPickups = pickups.slice((page - 1) * limit, page * limit);

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <AgentHeader />
      <div className="p-4 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold text-green-700 mb-4">My Pickups</h2>

        <div className="space-y-4">
          {currentPickups.map((pickup, index) => (
            <div key={index} className="bg-white p-4 rounded-xl shadow">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold">
                  {pickup.name} - {pickup.location}
                </h3>
                <span
                  className={`text-sm font-medium px-2 py-1 rounded 
                    ${pickup.status === 'Completed'
                      ? 'bg-blue-100 text-blue-700'
                      : pickup.status === 'Pending'
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-gray-200 text-gray-600'
                    }`}
                >
                  {pickup.status}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Waste Type: <strong>{pickup.type}</strong>
              </p>
              <div className="mt-3 flex gap-2">
                <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                  Mark as Completed
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                  Skip
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '30px',
          }}
        >
          <Pagination count={totalPages} page={page} onChange={handleChange} color="primary" />
        </Stack>
      </div>
      <AgentFooter />
    </div>
  );
}

export default AgentPickups;
