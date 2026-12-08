import { Card, CardActionArea, CardContent, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { memo, useState } from 'react';


function DocumentCard({ document, onRename, onDelete }) {
    const [anchorEl, setAnchorEl] = useState(null);
    const openContextMenu = Boolean(anchorEl);

    const handleMenuOpen = (event) => {
        event.stopPropagation();
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleRename = () => {
        handleMenuClose();
        onRename(document);
    };

    const handleDelete = () => {
        handleMenuClose();
        onDelete(document);
    };

    return (
        <Card sx={{
            position: 'relative',
            width: 225, '&:hover .document-card-menu, &:focus-within .document-card-menu': {
                opacity: 1
            },
        }}>
            <IconButton
                className='document-card-menu'
                size='small'
                onClick={handleMenuOpen}
                sx={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    zIndex: 1,
                    opacity: 0,
                    transition: 'opacity 0.2s',
                }}
            >
                <MoreVertIcon fontSize='small' />
            </IconButton>
            <Menu
                anchorEl={anchorEl}
                open={openContextMenu}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={handleRename}>Rename</MenuItem>
                <MenuItem onClick={handleDelete}>Delete</MenuItem>
            </Menu>
            <CardActionArea>
                <CardContent>
                    <Typography variant='body1'>
                        {document.title}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                        {document.description}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    )
}

export default memo(DocumentCard);