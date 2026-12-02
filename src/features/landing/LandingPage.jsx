import Divider from '@mui/material/Divider';
import LandingAppBar from './components/LandingAppBar';
import Hero from './components/Hero';
import { Container, Dialog, DialogContent } from '@mui/material';
import { useState } from 'react';
import Auth from '../auth/Auth';

export default function LandingPage() {
  const [authOpen, setAuthOpen] = useState(false)
  const [isLoginDefault, setIsLoginDefault] = useState(false)

  const signIn = () => {
    setIsLoginDefault(true);
    setAuthOpen(true);
  }
  const signUp = () => {
    setIsLoginDefault(false);
    setAuthOpen(true);
  }
  const closeAuth = () => setAuthOpen(false)

  return (
    <>
      <LandingAppBar onSignIn={signIn} onSignUp={signUp}/>
      <Hero onGetStarted={signUp} />
      <Container maxWidth="lg">
        <Divider />
      </Container>

      <Dialog
        open={authOpen}
        onClose={closeAuth}
        maxWidth="xs"
      >
        <DialogContent>
          <Auth isLoginDefault={isLoginDefault}/>
        </DialogContent>
      </Dialog>

    </>
  );
}