import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Products: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h3" gutterBottom>
          Products Page
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Product catalog coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default Products;