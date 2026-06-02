import { useEffect, useState } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, Chip 
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { productApi } from '../services/api';
import type { Product } from '../types';

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', sku: '', price: 0, stock: 0 });

  const fetchProducts = async () => {
    try {
      const res = await productApi.getAll();
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpen = (product: any = null) => {
    if (product) {
      setEditingId(product.id);
      setFormData({ name: product.name, sku: product.sku, price: product.price, stock: product.stock });
    } else {
      setEditingId(null);
      setFormData({ name: '', sku: '', price: 0, stock: 0 });
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSave = async () => {
    try {
      if (editingId) {
        await productApi.update(editingId, formData);
      } else {
        await productApi.create(formData);
      }
      handleClose();
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure?")) {
      await productApi.delete(id);
      fetchProducts();
    }
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()));

  const getStockBadge = (stock: number) => {
    if (stock === 0) return <Chip label="Out of Stock" sx={{ bgcolor: 'error.light', color: 'error.dark', fontWeight: 600 }} size="small" />;
    if (stock <= 10) return <Chip label="Low Stock" sx={{ bgcolor: 'warning.light', color: 'warning.dark', fontWeight: 600 }} size="small" />;
    return <Chip label="In Stock" sx={{ bgcolor: 'success.light', color: 'success.dark', fontWeight: 600 }} size="small" />;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 4, gap: 2 }}>
        <Box>
          <Typography variant="h4">Products</Typography>
          <Typography variant="body2" color="text.secondary">Manage your inventory catalog</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()} sx={{ alignSelf: { xs: 'flex-start', sm: 'auto' } }}>
          Add Product
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3, display: 'flex', alignItems: 'center', boxShadow: 'none' }}>
        <TextField
          fullWidth
          placeholder="Search by product name or SKU..."
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ '& fieldset': { border: 'none' }, bgcolor: 'background.default' }}
        />
      </Paper>

      {/* Desktop Table View */}
      <TableContainer component={Paper} sx={{ display: { xs: 'none', md: 'block' }, boxShadow: 'none' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product Name</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredProducts.map((p) => (
              <TableRow key={p.id} hover>
                <TableCell sx={{ fontWeight: 500 }}>{p.name}</TableCell>
                <TableCell sx={{ color: 'text.secondary' }}>{p.sku}</TableCell>
                <TableCell>${p.price.toFixed(2)}</TableCell>
                <TableCell>{p.stock}</TableCell>
                <TableCell>{getStockBadge(p.stock)}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleOpen(p)} size="small" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}><EditIcon fontSize="small" /></IconButton>
                  <IconButton onClick={() => handleDelete(p.id)} size="small" sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}><DeleteIcon fontSize="small" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filteredProducts.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8, color: 'text.secondary' }}>
                  No products found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Mobile Card View */}
      <Box sx={{ display: { xs: 'flex', md: 'none' }, flexDirection: 'column', gap: 2 }}>
        {filteredProducts.map((p) => (
          <Paper key={p.id} sx={{ p: 2, boxShadow: 'none' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{p.name}</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>${p.price.toFixed(2)}</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>SKU: {p.sku}</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">Stock: {p.stock}</Typography>
                {getStockBadge(p.stock)}
              </Box>
              <Box>
                <IconButton onClick={() => handleOpen(p)} size="small"><EditIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleDelete(p.id)} size="small" color="error"><DeleteIcon fontSize="small" /></IconButton>
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>{editingId ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        <DialogContent dividers sx={{ borderBottom: 'none' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <TextField label="Product Name" fullWidth value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <TextField label="SKU" fullWidth value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField label="Price ($)" type="number" fullWidth value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
              <TextField label="Initial Stock" type="number" fullWidth value={formData.stock} onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save Product</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Products;
