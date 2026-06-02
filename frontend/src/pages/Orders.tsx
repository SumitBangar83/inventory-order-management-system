import { useEffect, useState } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, MenuItem, Select, FormControl, InputLabel
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { orderApi, customerApi, productApi } from '../services/api';
import type { Order, Customer, Product } from '../types';

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [customerId, setCustomerId] = useState('');
  const [orderItems, setOrderItems] = useState<{product_id: string, quantity: number}[]>([]);

  const fetchOrders = async () => {
    try {
      const res = await orderApi.getAll();
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDependencies = async () => {
    try {
      const [custRes, prodRes] = await Promise.all([
        customerApi.getAll(),
        productApi.getAll()
      ]);
      setCustomers(custRes.data);
      setProducts(prodRes.data.filter((p: any) => p.stock > 0));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchDependencies();
  }, []);

  const handleOpen = () => {
    setCustomerId('');
    setOrderItems([]);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleAddItem = () => {
    if (products.length > 0) {
      setOrderItems([...orderItems, { product_id: products[0].id, quantity: 1 }]);
    }
  };

  const handleItemChange = (index: number, field: string, value: any) => {
    const newItems = [...orderItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setOrderItems(newItems);
  };

  const handleSave = async () => {
    try {
      await orderApi.create({
        customer_id: customerId,
        items: orderItems
      });
      handleClose();
      fetchOrders();
      fetchDependencies(); // refresh stock
    } catch (err: any) {
      alert(err.response?.data?.detail || "Error creating order");
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 4, gap: 2 }}>
        <Box>
          <Typography variant="h4">Orders</Typography>
          <Typography variant="body2" color="text.secondary">Manage customer orders and fulfillment</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen} sx={{ alignSelf: { xs: 'flex-start', sm: 'auto' } }}>
          Create Order
        </Button>
      </Box>

      {/* Desktop Table View */}
      <TableContainer component={Paper} sx={{ display: { xs: 'none', md: 'block' }, boxShadow: 'none' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Total Amount</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o.id} hover>
                <TableCell sx={{ fontFamily: 'monospace', color: 'text.secondary' }}>{o.id.substring(0, 8)}...</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{o.customer?.name || o.customer_id}</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>${o.total_amount.toFixed(2)}</TableCell>
                <TableCell sx={{ color: 'text.secondary' }}>{new Date(o.created_at).toLocaleString()}</TableCell>
              </TableRow>
            ))}
            {orders.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 8, color: 'text.secondary' }}>No orders found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Mobile Card View */}
      <Box sx={{ display: { xs: 'flex', md: 'none' }, flexDirection: 'column', gap: 2 }}>
        {orders.map((o) => (
          <Paper key={o.id} sx={{ p: 2, boxShadow: 'none' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{o.customer?.name || 'Unknown'}</Typography>
              <Typography variant="subtitle1" color="primary.main" sx={{ fontWeight: 600 }}>${o.total_amount.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ fontFamily: 'monospace', color: 'text.secondary' }}>{o.id.substring(0, 8)}...</Typography>
              <Typography variant="body2" color="text.secondary">{new Date(o.created_at).toLocaleDateString()}</Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>Create New Order</DialogTitle>
        <DialogContent dividers sx={{ borderBottom: 'none', backgroundColor: 'background.default' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            <Paper sx={{ p: 3, boxShadow: 'none' }}>
              <Typography variant="subtitle2" sx={{ mb: 2 }}>Customer Details</Typography>
              <FormControl fullWidth>
                <InputLabel>Select Customer</InputLabel>
                <Select value={customerId} onChange={(e) => setCustomerId(e.target.value)} label="Select Customer">
                  {customers.map(c => (
                    <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Paper>
            
            <Paper sx={{ p: 3, boxShadow: 'none' }}>
              <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="subtitle2">Order Items</Typography>
                <Button onClick={handleAddItem} size="small" variant="outlined" startIcon={<AddIcon />}>Add Item</Button>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {orderItems.map((item, index) => (
                  <Box key={index} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <FormControl fullWidth>
                      <InputLabel>Product</InputLabel>
                      <Select value={item.product_id} onChange={(e) => handleItemChange(index, 'product_id', e.target.value)} label="Product">
                        {products.map(p => (
                          <MenuItem key={p.id} value={p.id}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                              <span>{p.name}</span>
                              <span style={{ color: '#6B7280' }}>${p.price} (Stock: {p.stock})</span>
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <TextField 
                      type="number" 
                      label="Qty" 
                      value={item.quantity} 
                      onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))}
                      slotProps={{ htmlInput: { min: 1 } }}
                      sx={{ width: '100px' }}
                    />
                  </Box>
                ))}
                {orderItems.length === 0 && (
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                    No items added yet. Click "Add Item" to begin.
                  </Typography>
                )}
              </Box>
            </Paper>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1, backgroundColor: 'background.default' }}>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button onClick={handleSave} variant="contained" disabled={!customerId || orderItems.length === 0}>Complete Order</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Orders;
