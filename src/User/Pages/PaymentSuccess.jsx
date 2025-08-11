import React from 'react';
import { Link } from 'react-router-dom';

function PaymentSuccess() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-md text-center w-96">
        <h1 className="text-2xl font-bold mb-4 text-green-600 dark:text-green-400">Payment Successful</h1>
        <p className="text-gray-700 dark:text-gray-300 mb-6">Thank you! Your payment of ₹300 has been processed.</p>
        <Link to={'/'}> <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-md">
          Go to Dashboard
        </button></Link>
       
      </div>
    </div>
  );
}

export default PaymentSuccess;
