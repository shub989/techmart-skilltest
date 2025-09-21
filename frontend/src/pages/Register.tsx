import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Register: React.FC = () => (
  <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h3" gutterBottom>Register</Typography>
      <Typography variant="h6" color="text.secondary">User registration coming soon...</Typography>
    </Box>
  </Container>
);

export default Register;