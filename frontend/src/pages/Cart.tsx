import React from 'react';
import { Container, Typography, Box } from '@mui/material';

// Create all other placeholder pages
const Cart: React.FC = () => (
  <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h3" gutterBottom>Cart</Typography>
      <Typography variant="h6" color="text.secondary">Shopping cart coming soon...</Typography>
    </Box>
  </Container>
);

export default Cart;