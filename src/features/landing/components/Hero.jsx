import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';


export default function Hero({ onGetStarted }) {
    return (
        <Box
            sx={(theme) => ({
                backgroundImage: `radial-gradient(
                    ellipse 120% 60% at 50% -20%,
                    rgba(${theme.vars.palette.primary.mainChannel} / ${theme.palette.mode === 'dark' ? 0.6 : 0.3
                    }),
                    transparent
                )`,
            })}
        >
            <Container
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    pt: { xs: 14, sm: 20 },
                    pb: { xs: 8, sm: 12 },
                }}
            >
                <Stack
                    spacing={2}
                    useFlexGap
                    sx={{ alignItems: 'center', width: { xs: '100%', sm: '70%' } }}
                >
                    <Typography
                        variant="h1"
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: 'center',
                            fontSize: 'clamp(3rem, 10vw, 3.5rem)',
                        }}
                    >
                        Zsolt&nbsp;Kovari&nbsp;{' '}
                        <Typography
                            component="span"
                            variant="h1"
                            sx={(theme) => ({
                                fontSize: 'inherit',
                                color: 'primary.main',
                                ...theme.applyStyles('dark', {
                                    color: 'primary.light',
                                }),
                            })}
                        >
                            DEMO
                        </Typography>
                    </Typography>
                    <Typography
                        sx={{
                            textAlign: 'center',
                            color: 'text.secondary',
                            width: { sm: '100%', md: '80%' },
                        }}
                    >
                        This is a React-based demo application built with tools such as MUI, Firebase, and Netlify.
                        It also includes a desktop version built with Electron, as well as 
                        iOS and Android versions packaged with Cordova, built on Bitrise.
                    </Typography>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        sx={{ minWidth: 'fit-content' }}
                        onClick={onGetStarted}
                    >
                        Getting started
                    </Button>
                </Stack>
            </Container>
        </Box>
    );
}