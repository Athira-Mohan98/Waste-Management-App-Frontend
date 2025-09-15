import React from 'react';
import { Link } from 'react-router-dom';

function PaymentFailure() {
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl text-center w-96">
        <img src="https://cdni.iconscout.com/illustration/premium/thumb/payment-failed-4344453-3613881.png" alt="" className="mx-auto mb-6 rounded-lg w-68 h-50 object-cover"/>
        <h1 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">Oops!! Payment Failed</h1>
        <p className="text-gray-700 dark:text-gray-300 mb-6">Something went wrong. Please try again.</p>
     
     <Link to={'/store'}>  <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-md me-5">
          Try Again
        </button></Link> 
        <Link to={'/'}>  <button className="bg-blue-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-md">
         Back to Home
        </button></Link> 
      </div>
    </div>
  );
}

export default PaymentFailure;
