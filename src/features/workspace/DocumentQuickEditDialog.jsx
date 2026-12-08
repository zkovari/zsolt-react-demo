import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material';
import { useState } from 'react';


export default function DocumentQuickEditDialog({ documentRef, onClose, onSubmit }) {
    const [name, setName] = useState(documentRef?.title ?? '');

    const handleSubmit = (event) => {
        if (name) {
            event.preventDefault();
            event.stopPropagation();
            onSubmit(name.trim());
        }
    };

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth='xs'>
            <DialogTitle>{documentRef ? 'Edit document' : 'Create new document'}</DialogTitle>
            <DialogContent>
                <TextField
                    autoFocus
                    fullWidth
                    label='Document name'
                    value={name}
                    placeholder='Untitled document'
                    onChange={(event) => setName(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            handleSubmit(event);
                        }
                    }}
                    sx={{ mt: 1 }}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    variant='contained'
                    onClick={handleSubmit}
                    disabled={!name.trim()}
                >
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );

};