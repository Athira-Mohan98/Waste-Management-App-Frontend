import React from 'react';
import { Link } from 'react-router-dom';

function PaymentFailure() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-md text-center w-96">
        <h1 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">Payment Failed</h1>
        <p className="text-gray-700 dark:text-gray-300 mb-6">Oops! Something went wrong. Please try again.</p>
     
     <Link to={'/'}>  <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-md">
          Try Again
        </button></Link> 
      </div>
    </div>
  );
}

export default PaymentFailure;
