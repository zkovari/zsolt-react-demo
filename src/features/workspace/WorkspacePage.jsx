import { Box, Container, Divider, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useAuth } from '../auth/authContext';
import { useCallback, useEffect, useState } from 'react';
import { getUserDocuments, createDocument, deleteDocument, updateDocument } from './documentService';
import DocumentCard from './DocumentCard';
import DocumentQuickEditDialog from './DocumentQuickEditDialog';
import DeletionConfirmationDialog from '../../components/confirm/DeletionConfirmationDialog';


export default function WorkspacePage() {
    const { user } = useAuth();
    const [editedDocument, setEditedDocument] = useState();
    const [documentToDelete, setDocumentToDelete] = useState(null);
    const [documents, setDocuments] = useState([]);
    const [quickEditorDialog, setQuickEditorDialog] = useState();

    useEffect(() => {
        if (!user) return;

        let active = true;

        getUserDocuments(user.uid).then((documents) => {
            if (active) setDocuments(documents)
        })

        return () => {
            active = false;
        }
    }, [user]);

    const requestAddDocument = async () => {
        setEditedDocument(null);
        setQuickEditorDialog(true);
    };

    const requestRename = useCallback((document) => {
        setEditedDocument(document);
        setQuickEditorDialog(true);
    }, []);

    const submitDocument = async (title) => {
        setQuickEditorDialog(false);
        if (editedDocument) {
            await updateDocument(editedDocument.id, title)
            setDocuments((current) =>
                current.map((document) =>
                    document.id === editedDocument.id
                        ? { ...document, title }
                        : document
                )
            );
        } else {
            const newDocument = await createDocument(user.uid, title);
            setDocuments((current) => [...current, newDocument]);
        }
    }

    const cancelDocumentEditor = () => {
        setQuickEditorDialog(false);
    }

    const requestDelete = useCallback((document) => {
        setDocumentToDelete(document);
    }, []);

    const handleDelete = async () => {
        setDocumentToDelete(null);
        await deleteDocument(documentToDelete.id);
    
        setDocuments((current) =>
            current.filter((item) => item.id !== documentToDelete.id)
        );
    };

    return (
        <Container maxWidth='lg' sx={{ py: 4 }}>
            <Stack direction='row' spacing={2}
                sx={{
                    alignItems: 'center',
                    mb: 1,
                    ml: 1
                }}>
                <Typography variant='h5'>
                    My Documents
                </Typography>
                <Tooltip title='Add a new document'>
                    <IconButton size='small' sx={{
                        bgcolor: 'primary.light',
                        color: 'primary.contrastText',
                        '&:hover': {
                            bgcolor: 'primary.main',
                        },
                    }} onClick={requestAddDocument}
                    >
                        <AddRoundedIcon />
                    </IconButton>
                </Tooltip>
            </Stack>
            <Divider></Divider>
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 2,
                    my: 3,
                    mx: 2
                }}
            >
                {documents.map((document) => (
                    <DocumentCard key={document.id}
                        document={document}
                        onRename={requestRename}
                        onDelete={requestDelete}>
                    </DocumentCard>
                ))}
            </Box>

            {quickEditorDialog &&
                <DocumentQuickEditDialog documentRef={editedDocument} onSubmit={submitDocument} onClose={cancelDocumentEditor}>
                </DocumentQuickEditDialog>
            }

            {documentToDelete && (
                <DeletionConfirmationDialog
                    title='Delete document?'
                    message={`Are you sure you want to delete '${documentToDelete.title}'?`}
                    onConfirm={handleDelete}
                    onCancel={() => setDocumentToDelete(null)}
                />
            )}

        </Container>

    );
}