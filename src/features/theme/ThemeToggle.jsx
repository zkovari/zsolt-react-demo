import { useColorScheme } from '@mui/material/styles';
import { IconButton, Tooltip } from '@mui/material';
import { DarkMode, LightMode } from '@mui/icons-material';

export default function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();

  if (!mode) {
    return null;
  }

  const currentMode = systemMode ?? mode

  return (
    <Tooltip title='Toggle theme'>
      <IconButton
        onClick={() => setMode(currentMode === 'light' ? 'dark' : 'light')}
      >
        {currentMode === 'light' ? <DarkMode /> : <LightMode />}
      </IconButton>
    </Tooltip>
  );
}