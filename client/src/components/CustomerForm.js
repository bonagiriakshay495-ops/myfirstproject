import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, FormControl, InputLabel, Select, MenuItem, CircularProgress } from '@mui/material';

export default function CustomerForm({ onAdd }) {
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);


  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    setLoadingUsers(true);
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((r) => r.json())
      .then((data) => setUsers(data))
      .catch(() => setUsers([]))
      .finally(() => setLoadingUsers(false));
  }, []);



  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !age || !email.trim() || !phone.trim()) return;
    const payload = { name, age, email, phone };
    fetch('/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw res;
        return res.json();
      })
      .then((created) => {
        onAdd(created);
        setName('');
        setAge('');
        setEmail('');
        setPhone('');
      })
      .catch(async (err) => {
        let msg = 'Failed to add customer';
        try {
          const body = await err.json();
          if (body && body.error) msg = body.error;
        } catch (_) {}
        console.error(msg);
      });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <FormControl fullWidth>
        <InputLabel id="user-select-label">Name</InputLabel>
        <Select
          labelId="user-select-label"
          value={name}
          label="Name"
          onChange={e => {
            const selectedUser = users.find(u => u.name === e.target.value);
            setName(selectedUser ? selectedUser.name : '');
            setEmail(selectedUser ? selectedUser.email : '');
            setPhone(selectedUser ? selectedUser.phone : '');
          }}
        >
          {loadingUsers ? (
            <MenuItem value="">
              <CircularProgress size={18} />
            </MenuItem>
          ) : (
            users.map((u) => (
              <MenuItem key={u.id} value={u.name}>
                {u.name}
              </MenuItem>
            ))
          )}
        </Select>
      </FormControl>

      <TextField
        label="Email"
        value={email}
        InputProps={{ readOnly: true }}
        fullWidth
        sx={{ mt: 1 }}
        name="email"
      />

      <TextField
        label="Phone"
        value={phone}
        InputProps={{ readOnly: true }}
        fullWidth
        sx={{ mt: 1 }}
        name="phone"
      />

      <TextField
        label="Age"
        value={age}
        onChange={e => setAge(e.target.value)}
        type="number"
        name="age"
      />

      <Button type="submit" variant="contained" sx={{ mt: 2 }}>Add Customer</Button>
    </Box>
  )
}
