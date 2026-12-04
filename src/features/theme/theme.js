import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data-mui-color-scheme',
  },

  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#904684',
        },
        background: {
          default: '#f8f9fa',
          paper: '#FcFcFc',
      },
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#904684',
        },
      },
    },
  },
});

export default theme;