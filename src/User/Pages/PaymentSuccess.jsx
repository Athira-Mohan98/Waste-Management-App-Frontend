import React from 'react';
import { Link } from 'react-router-dom';

function PaymentSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl  text-center w-full max-w-md">
        
        {/* Success GIF */}
        <img
          src="https://cdn.dribbble.com/users/2587132/screenshots/17535419/onboard_card_swipe_2.gif"
          alt="Success"
          className="mx-auto mb-6 rounded-lg shadow-md w-58 h-50 object-cover"
        />

        {/* Success Message */}
        <h1 className="text-3xl font-bold mb-2 text-green-600 dark:text-green-400">Payment Successful</h1>
        <h2 className="text-lg text-gray-700 dark:text-gray-300 mb-4">Wohoo... 🎉</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">Your payment has been processed successfully.</p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/">
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-md shadow-md">
              Go to Home
            </button>
          </Link>
          <Link to="/store">
            <button className="bg-white hover:bg-green-100 text-green-700 font-semibold px-6 py-2 rounded-md border border-green-600 shadow-md">
              Buy More Items
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentSuccess;
