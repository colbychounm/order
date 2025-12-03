import {
  createTheme,
  ThemeProvider as MuiThemeProvider,
} from '@mui/material/styles';
import type { PropsWithChildren } from 'react';

const theme = createTheme({
  palette: {
    primary: {
      main: '#7F9BCA',
      light: '#E9EFF7',
      dark: '#051837',
    },
    secondary: {
      main: '#F6F6F6',
      light: '#FEFCF9',
      dark: '#9f9c9cff',
    },
    text: {
      primary: '#061838',
      secondary: '#845C2D',
      disabled: '#727272',
    },
  },
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiIconButton: {
      defaultProps: {
        style: {
          padding: 'unset',
        },
      },
    },
  },
});

export default function ThemeProvider({ children }: PropsWithChildren) {
  return <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>;
}
