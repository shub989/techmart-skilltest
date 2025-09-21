import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Contact: React.FC = () => (
  <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h3" gutterBottom>Contact Us</Typography>
      <Typography variant="h6" color="text.secondary">Contact information coming soon...</Typography>
    </Box>
  </Container>
);

export default Contact;