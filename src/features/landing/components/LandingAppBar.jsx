import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import ThemeToggle from '../../theme/ThemeToggle';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
    backdropFilter: 'blur(24px)',
    border: '1px solid',
    borderColor: theme.vars.palette.divider,
    backgroundColor: `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`,
    boxShadow: theme.vars.shadows[1],
    padding: '8px 12px',
}));

export default function LandingAppBar({ onSignIn, onSignUp }) {

    return (
        <AppBar
            position="fixed"
            sx={{
                boxShadow: 0,
                bgcolor: 'transparent',
                backgroundImage: 'none',
                mt: 'calc(var(--template-frame-height, 0px) + 28px)',
            }}
        >
            <Container maxWidth="lg">
                <StyledToolbar variant="dense" disableGutters>
                    <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
                        <Button variant="text" size="small">
                            ZsoltDemo
                        </Button>
                    </Box>
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 1,
                            alignItems: 'center',
                        }}
                    >
                        <Button color="primary" variant="text" size="small" onClick={onSignIn}>
                            Sign in
                        </Button>
                        <Button color="primary" variant="contained" size="small" onClick={onSignUp}>
                            Sign up
                        </Button>
                        <ThemeToggle />
                    </Box>
                </StyledToolbar>
            </Container>
        </AppBar>
    );
}