import { AppBar, Box, Button, IconButton, Menu, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router'
import Toolbar from '@mui/material/Toolbar';
import UserAvatar from './UserAvatar';
import { useAuth } from '../features/auth/authContext';
import { useState } from 'react';
import ThemeToggle from '../features/theme/ThemeToggle';
import { logout } from '../features/auth/authService';

export default function Navbar() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleAvatarClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const logOut = () => {
        handleMenuClose();
        logout();
    }

    return (
        <AppBar position="static">
            <Toolbar>
                <Button variant="text" size="small" color="inherit" onClick={() => navigate('/')} autoFocus={false}>
                    ZsoltDemo
                </Button>
                <Box sx={{ flexGrow: 1 }} />
                <IconButton onClick={handleAvatarClick} aria-label="User menu">
                    <UserAvatar user={user}></UserAvatar>
                </IconButton>
                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleMenuClose}
                >
                    <Box sx={{ textAlign: 'right' }}>
                        <ThemeToggle />
                    </Box>
                    <MenuItem disabled onClick={handleMenuClose}>Settings</MenuItem>
                    <MenuItem onClick={logOut}>Sign out</MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>
    )
}