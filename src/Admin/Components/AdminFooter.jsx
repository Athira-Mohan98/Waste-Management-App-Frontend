import React from 'react';
import { Box, Typography } from '@mui/material';
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { SiFacebook } from "react-icons/si";

function AdminFooter() {
  return (
    <Box sx={{ bgcolor: 'rgba(5, 94, 34, 1)', color: 'white', py: 4, mt: 8}}>
    
      <Typography variant="body2" className="text-center mb-4">
        ©2025 Ecoguardian • All rights reserved.
      </Typography>

      <div className="flex justify-center gap-6 text-2xl mb-6 mt-4">
        <a href="https://linkedin.com" target="_blank" className="hover:text-lime-300"><FaLinkedin /></a>
        <a href="https://twitter.com" target="_blank" className="hover:text-lime-300"><FaTwitter /></a>
        <a href="https://instagram.com" target="_blank" className="hover:text-lime-300"><FaInstagram /></a>
        <a href="https://facebook.com" target="_blank" className="hover:text-lime-300"><SiFacebook /></a>
      </div>
<hr />
  <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-16 px-4 py-8 text-white text-sm">
  
  <div className="px-20">
    <h4 className="text-xl font-semibold mb-4 ">Our Services</h4>
    <ul className="space-y-2">
      <li>Waste Pickup Scheduling</li>
      <li>Recycling Programs</li>
      <li>Eco-friendly Store</li>
      <li>Community Awareness</li>
    </ul>
  </div>

  <div className="px-20">
    <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
    <ul className="space-y-2">
      <li>Email: ecoguardian@gmail.com</li>
      <li>Phone: +91 9876543210</li>
      <li>Address: Green Street, Eco City</li>
    </ul>
  </div>
</div>


    </Box>
  );
}

export default AdminFooter;
