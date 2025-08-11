import React from 'react';
import AgentFooter from '../Components/AgentFooter';
import AgentHeader from '../Components/AgentHeader';

function AgentDashboard() {
  return (
    <div className="p-4 bg-gray-100 min-h-screen">
     <AgentHeader/>
      {/* Pickup */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-3">Today's Pickups</h3>
        <ul className="space-y-2">
          <li className="p-3 bg-gray-50 rounded-md shadow-sm flex justify-between">
            <span>John - MG Road</span>
            <span className="text-sm text-orange-500">Pending</span>
          </li>
          <li className="p-3 bg-gray-50 rounded-md shadow-sm flex justify-between">
            <span>Fathima - Kaloor</span>
            <span className="text-sm text-blue-500">Completed</span>
          </li>
          <li className="p-3 bg-gray-50 rounded-md shadow-sm flex justify-between">
            <span>Rohith - Edappally</span>
            <span className="text-sm text-orange-500">Pending</span>
          </li>
        </ul>
        <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">View All Pickups</button>
      </div>
<AgentFooter/>
  
    </div>
  );
}

export default AgentDashboard;
