import React from 'react';
import { List, ListItem, ListItemText, Paper, Typography } from '@mui/material';

export default function CustomerList({ customers = [] }) {
  if (!customers.length) {
    return <Typography variant="body1">No customers yet.</Typography>;
  }

  return (
    <Paper>
      <List>
        {customers.map((c, idx) => (
          <ListItem key={idx} divider>
            <ListItemText
              primary={c.name}
              secondary={`Age: ${c.age} • Email: ${c.email || '-'} • Phone: ${c.phone || '-'}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
