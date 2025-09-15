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
import {makePaymentAPI } from '../../Services/allAPIs';
import Swal from 'sweetalert2';
import { loadStripe } from '@stripe/stripe-js';

function Store() {

 const makepayment = async(product)=>{
    console.log(product);
      const token = sessionStorage.getItem('token');
      console.log(token);
      
    // initializing a Stripe instance.
   const stripe = await loadStripe('pk_test_51RxOmt3YofcPiQecPbmh21NcmYL0cV4udFaQaSrhyxfsh02rz5iwZcCDtLVxtuRO1wBNhjnTXHJPoAjneK56ml7S00p7JJCNwy');
   console.log(stripe);

  
       const reqheaders = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
  
  const reqBody = { Purchaseditems: product };
   try {
    const result = await makePaymentAPI(reqBody,reqheaders)
    console.log(result);
    const sessionID= result.data.sessionID
    const response = stripe.redirectToCheckout({
      sessionId:sessionID
    })
    if(response.error){
      console.log("error in payment");
      
    }
    
   } catch (error) {
    console.log("error"+error);
    
   }
    
  }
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
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹30 (Quantity - 1kg)</Typography>
              <Typography>Rich organic compost to nourish your garden naturally.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained"  onClick={()=>makepayment({itemName:"Organic Compost", price:30})} >Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 2 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Garden Soil Mix</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹20 (Quantity - 1kg)</Typography>
              <Typography>Perfect mix for all kinds of plants.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={()=>makepayment({itemName:"Garden Soil Mix", price:20})} >Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 3 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Eco-Friendly Pot</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹10 (Quantity - per 1 pot)</Typography>
              <Typography>Made from recycled materials and natural items</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={()=>makepayment({itemName:"Eco-Friendly Pot", price:10})}  >Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 4 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Natural Fertilizer</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹18 (Quantity - 1Ltr)</Typography>
              <Typography>Boost your plant growth naturally.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={()=>makepayment({itemName:"Natural Fertilizer", price:18})}  >Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 5 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Seed Pack</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹9 (Quantity - 1pack)</Typography>
              <Typography>Mixed seeds for seasonal vegetables.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={()=>makepayment({itemName:"Seed Pack", price:9})}  >Buy Now</Button>
            </CardActions>
          </Card>

          {/* Card 6 */}
          <Card sx={{ width: 300, padding: 2 }} className='border border-green-300 shadow'>
            <CardContent>
              <Typography variant="h6">Grow Kit</Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1 }}>₹25 (Quantity - 1kg)</Typography>
              <Typography>Everything you need to start a garden.</Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained" onClick={()=>makepayment({itemName:"Grow Kit", price:25})}  >Buy Now</Button>
            </CardActions>
          </Card>
        </Box>

      </div>
      <Footer />
    </div>
  );
}

export default Store;
