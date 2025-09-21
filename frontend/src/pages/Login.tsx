// TODO: YOU NEED TO IMPLEMENT THIS COMPONENT
// This is your skill test - implement a complete login system

import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';

// CHALLENGE: Implement these features yourself
// 1. Login form with email/password fields
// 2. Form validation (email format, required fields)
// 3. Submit form to backend API
// 4. Handle loading states and errors
// 5. Navigate to dashboard on success
// 6. Connect to Redux for state management

const Login: React.FC = () => {
  // YOUR CODE HERE
  // Implement: useState for form data
  // Implement: form submission handler
  // Implement: validation logic
  // Implement: API integration

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          TODO: Build Login Form
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center">
          Your mission: Create a complete authentication system
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Requirements to implement:
          </Typography>
          <ul>
            <li>Email and password input fields</li>
            <li>Form validation with error messages</li>
            <li>Loading states during submission</li>
            <li>Error handling for failed login</li>
            <li>Success redirection</li>
            <li>Redux integration</li>
            <li>Responsive design</li>
          </ul>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;