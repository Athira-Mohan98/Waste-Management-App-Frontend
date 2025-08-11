import React from 'react'
import AdminHeader from '../Components/AdminHeader'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { PieChart } from '@mui/x-charts/PieChart';
import AdminFooter from '../Components/AdminFooter';
import { Link } from 'react-router-dom';


function AdminHome() {
  return (
    <div>
      <AdminHeader />

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 4,
          justifyContent: 'center',
          padding: 4,
        }}
      >
        {/* Card 1 - Pending Approvals */}
        <Card sx={{ width: 300, padding: 2 }}>
          <CardContent>
            <Typography variant="h6" >Pending Approvals</Typography>
            <PieChart
              series={[
                {
                  data: [
                    { id: 0, value: 30, label: 'Approved' },
                    { id: 1, value: 70, label: 'Pending' },
                  ],
                },
              ]}
              width={250}
              height={150}
            />
            <Typography variant="body2">Some user pickups are still waiting for your approval.</Typography>
          </CardContent>
          <CardActions>
            <Link to={'/admin-approval'}> <Button variant="contained">Review Now</Button></Link>
           
          </CardActions>
        </Card>

        {/* Card 2 - Pending Requests */}
        <Card sx={{ width: 300, padding: 2 }}>
          <CardContent>
            <Typography variant="h6" >Pending Requests</Typography>
            <PieChart
              series={[
                {
                  data: [
                    { id: 0, value: 45, label: 'Resolved' },
                    { id: 1, value: 55, label: 'Pending' },
                  ],
                },
              ]}
              width={250}
              height={150}
            />
            <Typography variant="body2">Hey! You have some fresh suggestions & issues to check.</Typography>
          </CardContent>
          <CardActions>
            <Link to={'/admin-requests'}><Button variant="contained">Check Requests</Button></Link>
            
          </CardActions>
        </Card>

        {/* Card 3 - Vacancies */}
        <Card sx={{ width: 300, padding: 2 }}>
          <CardContent>
            <Typography variant="h6" >Vacancies</Typography>
            <PieChart
              series={[
                {
                  data: [
                    { id: 0, value: 65, label: 'Filled' },
                    { id: 1, value: 35, label: 'Open' },
                  ],
                },
              ]}
              width={250}
              height={150}
            />
            <Typography variant="body2">Click to see open job positions and updates.</Typography>
          </CardContent>
          <CardActions>
            <Link to={'/admin-agents'}> <Button variant="contained">View Vacancies</Button></Link>
           
          </CardActions>
        </Card>
      </Box>

      <Card sx={{ width: 1000, padding: 2, margin: 'auto', mt: 4 }}>
        <CardContent>
          <Typography variant="h6">Overall User Status</Typography>
          <PieChart
            series={[
              {
                data: [
                  { id: 0, value: 1500, label: 'Active Users' },
                  { id: 1, value: 100, label: 'Inactive Users' },
                ],
              },
            ]}
            width={400}
            height={250}
          />
        </CardContent>
      </Card>
      <AdminFooter/>
    </div>
  );
}

export default AdminHome;
