import React, { useState, useEffect } from 'react';
import './App.css';
import { Container, Typography, Box, Button } from '@mui/material';
import CustomerForm from './components/CustomerForm';
import CustomerList from './components/CustomerList';


function App() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch('/customers')
      .then((r) => r.json())
      .then((data) => setCustomers(data))
      .catch(() => setCustomers([]));
  }, []);

  const addCustomer = (customer) => {
    setCustomers((prev) => [...prev, customer]);
  };

  // Helper to get latest form values from CustomerForm
  const getFormValues = () => {
    const form = document.querySelector('form');
    if (!form) return {};
    const formData = new FormData(form);
    // selectedName is the value of the dropdown (name field)
    const selectedName = formData.get('name') || '';
    const age = formData.get('age') || '';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || '';
    return { selectedName, age, email, phone };
  };

  const createDatabase = () => {
    const { selectedName, age, email, phone } = getFormValues();
    const name = selectedName;
    console.log({ name, age, email, phone });
    fetch('http://localhost:5000/create-database', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, age, email, phone }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to send data');
        return res.json();
      })
      .then((data) => {
        alert(data.message || 'Success');
      })
      .catch(() => {
        alert('Failed to send data');
      });
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Customer Data
      </Typography>
      <Box sx={{ mb: 3 }}>
        <Button variant="outlined" sx={{ mb: 2 }} onClick={createDatabase}>
          Create Database
        </Button>
        <CustomerForm onAdd={addCustomer} />
      </Box>
      <CustomerList customers={customers} />
      {/* External Users table removed as per requirements */}
    </Container>
  );
}

export default App;
