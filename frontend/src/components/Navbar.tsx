import { AppBar, Toolbar, Typography, IconButton, Box, Avatar, InputBase, alpha } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(8px)',
        color: 'text.primary',
        boxShadow: 'none',
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMenuClick}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700, display: { xs: 'none', sm: 'block' } }}>
            InventoryHQ
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Mock Search Bar */}
          <Box sx={{
            position: 'relative',
            borderRadius: 2,
            backgroundColor: (theme) => alpha(theme.palette.common.black, 0.04),
            '&:hover': { backgroundColor: (theme) => alpha(theme.palette.common.black, 0.06) },
            mr: 2,
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            px: 2,
            py: 0.5
          }}>
            <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
            <InputBase placeholder="Search..." sx={{ color: 'text.primary', fontSize: '0.875rem' }} />
          </Box>
          
          <IconButton size="small" sx={{ color: 'text.secondary' }}>
            <NotificationsNoneIcon />
          </IconButton>
          <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main', fontSize: '0.875rem' }}>JS</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
