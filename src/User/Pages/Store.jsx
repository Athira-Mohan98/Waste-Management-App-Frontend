import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { AllPurchaseAPI } from '../../Services/allAPIs';
import Swal from 'sweetalert2';

function Store() {
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({ itemName: '', price: '' });

  const handleOpen = (itemName, price) => {
    setSelectedProduct({ itemName, price });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct({ itemName: '', price: '' });
  };

 const handleConfirmPurchase = async () => {
 
  try {
    const token = sessionStorage.getItem('token');
    const reqHeaders = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

     const reqBody = {
    itemName: selectedProduct.itemName,
    price: selectedProduct.price,
    date: new Date()
  };

  console.log('Confirmed purchase:', reqBody);
  
    const result = await AllPurchaseAPI(reqBody, reqHeaders); 
    console.log(result);
  

    if (result.status === 200) {
      Swal.fire({
        text: 'Purchase successful!',
        icon: 'success',
        confirmButtonColor: '#1f3b15ff',
        confirmButtonText: 'OK'
      });
    }
  } catch (error) {
    console.error(error);
    Swal.fire({
      text: 'Something went wrong!',
      icon: 'error',
      confirmButtonColor: '#a00',
      confirmButtonText: 'Try Again'
    });
  }

  handleClose();
};

  return (
    <div>
      <Header />
      <div>
        <h2 className='text-center text-3xl mt-4 mb-6 text-green-600 font-bold'>Buy from our Store</h2>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 4,
            justifyContent: 'center',
            padding: 4
          }}
        >
          {/* Card 1 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Organic Compost</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹30</Typography>
              <Typography>Rich organic compost to nourish your garden naturally.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={() => handleOpen('Organic Compost', 30)}>Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 2 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Garden Soil Mix</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹20</Typography>
              <Typography>Perfect mix for all kinds of plants.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={() => handleOpen('Garden Soil Mix', 20)}>Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 3 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Eco-Friendly Pot</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹10</Typography>
              <Typography>Made from recycled materials and natural items</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={() => handleOpen('Eco-Friendly Pot', 10)}>Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 4 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Natural Fertilizer</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹18</Typography>
              <Typography>Boost your plant growth naturally.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={() => handleOpen('Natural Fertilizer', 18)}>Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 5 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Seed Pack</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹9</Typography>
              <Typography>Mixed seeds for seasonal vegetables.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={() => handleOpen('Seed Pack', 9)}>Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 6 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Grow Kit</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹25</Typography>
              <Typography>Everything you need to start a garden.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={() => handleOpen('Grow Kit', 25)}>Buy Now</Button>
            </CardActions>
          </Card>
        </Box>

        {/* Modal */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Confirm Purchase</DialogTitle>
          <DialogContent>
            <Typography>
              Do you want to buy <strong>{selectedProduct.itemName}</strong> for ₹{selectedProduct.price}?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="secondary">Cancel</Button>
            <Button onClick={handleConfirmPurchase} variant="contained" color="primary">Confirm</Button>
          </DialogActions>
        </Dialog>
      </div>
      <Footer />
    </div>
  );
}

export default Store;
