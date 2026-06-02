import { useEffect, useState } from 'react';
import { Box, Typography, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { dashboardApi } from '../services/api';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
// import { Product } from '../types';
import type { Product } from '../types/index';
const Dashboard = () => {
  const [stats, setStats] = useState({ total_products: 0, total_customers: 0, total_orders: 0, total_revenue: 0 });
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, lowStockRes] = await Promise.all([
          dashboardApi.getStats(),
          dashboardApi.getLowStock()
        ]);
        setStats(statsRes.data);
        setLowStockProducts(lowStockRes.data);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { title: 'Total Products', value: stats.total_products, icon: <InventoryIcon color="primary" />, bg: 'rgba(79, 70, 229, 0.1)' },
    { title: 'Total Customers', value: stats.total_customers, icon: <PeopleIcon color="secondary" />, bg: 'rgba(129, 140, 248, 0.1)' },
    { title: 'Total Orders', value: stats.total_orders, icon: <ShoppingCartIcon color="success" />, bg: 'rgba(16, 185, 129, 0.1)' },
    { title: 'Total Revenue', value: `$${stats.total_revenue.toFixed(2)}`, icon: <AttachMoneyIcon sx={{ color: '#F59E0B' }} />, bg: 'rgba(245, 158, 11, 0.1)' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4">Overview</Typography>
        <Typography variant="body2" color="text.secondary">Welcome back. Here's what's happening today.</Typography>
      </Box>
      
      <Box sx={{ display: 'flex', flexWrap: 'wrap', mx: -1.5, mb: 6 }}>
        {statCards.map((card, index) => (
          <Box sx={{ width: { xs: '100%', sm: '50%', md: '25%' }, p: 1.5 }} key={index}>
            <Card sx={{ p: 3, border: '1px solid', borderColor: 'divider', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>{card.title}</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>{card.value}</Typography>
                </Box>
                <Box sx={{ p: 1, borderRadius: 2, backgroundColor: card.bg }}>
                  {card.icon}
                </Box>
              </Box>
            </Card>
          </Box>
        ))}
      </Box>

      <Typography variant="h6" sx={{ mb: 2 }}>Low Stock Alerts</Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product Name</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell align="right">Current Stock</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {lowStockProducts.map(p => (
              <TableRow key={p.id} hover>
                <TableCell sx={{ fontWeight: 500 }}>{p.name}</TableCell>
                <TableCell sx={{ color: 'text.secondary' }}>{p.sku}</TableCell>
                <TableCell align="right">
                  <Box sx={{ 
                    display: 'inline-flex', 
                    px: 1.5, py: 0.5, 
                    borderRadius: 1, 
                    bgcolor: p.stock === 0 ? 'error.light' : 'warning.light',
                    color: p.stock === 0 ? 'error.dark' : 'warning.dark',
                    fontWeight: 600,
                    fontSize: '0.75rem'
                  }}>
                    {p.stock} left
                  </Box>
                </TableCell>
              </TableRow>
            ))}
            {lowStockProducts.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                  No low stock alerts. Everything is fully stocked!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Dashboard;
