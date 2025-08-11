import React from 'react';
import { Box, Typography } from '@mui/material';

function AdminFooter() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#097A2F',
        color: 'white',
        py: 2,
        textAlign: 'center',
        mt: 10,
      }}
    >
      <Typography variant="body2">
        ©2025 Ecoguardian • All rights reserved.
      </Typography>
    </Box>
  );
}

export default AdminFooter;
