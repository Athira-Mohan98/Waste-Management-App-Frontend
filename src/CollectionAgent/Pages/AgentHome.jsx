import React from 'react';
import { BarChart } from '@mui/x-charts';
import AgentFooter from '../Components/AgentFooter';
import AgentHeader from '../Components/AgentHeader';



function AgentHome() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
  <AgentHeader/>

      {/* Welcome  */}
      <div className="bg-white text-center py-4 mt-5 mx-4 rounded-xl">
        <h1 className='text-green-700 text-2xl font-semibold'>
          Welcome, Agent – Here’s your summary for today!
        </h1>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 mx-4">
        <div className="bg-green-100 rounded-xl shadow-md p-5 text-center">
          <h3 className="text-lg font-semibold text-green-700">Total Pickups</h3>
          <p className="text-3xl text-green-600 font-bold">10</p>
        </div>
        <div className="bg-blue-100 rounded-xl shadow-md p-5 text-center">
          <h3 className="text-lg font-semibold text-blue-700">Completed</h3>
          <p className="text-3xl text-blue-600 font-bold">6</p>
        </div>
        <div className="bg-orange-100 rounded-xl shadow-md p-5 text-center">
          <h3 className="text-lg font-semibold text-orange-700">Pending</h3>
          <p className="text-3xl text-orange-500 font-bold">4</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-xl shadow-md p-6 mx-4 mt-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Pickup Status Overview</h2>
        <BarChart
          xAxis={[{ data: ['Status'], scaleType: 'band' }]}
          series={[
            { data: [4], label: 'Pending', color: '#F97316' },  
            { data: [6], label: 'Completed', color: '#3B82F6' }, 
            { data: [1], label: 'Skipped', color: '#EF4444' }   
          ]}
          height={300}
        />
      </div>
<AgentFooter/>
    </div>
  );
}

export default AgentHome;
