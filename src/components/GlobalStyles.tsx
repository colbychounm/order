import { Global } from '@emotion/react';
import { useTheme } from '@mui/material';

export default function GlobalStyles() {
  const theme = useTheme();

  return (
    <Global
      styles={{
        a: {
          textDecoration: 'none',
          color: 'inherit',
        },
        body: {
          margin: 'unset',
        },
        color: theme.palette.text.primary,
      }}
    />
  );
}
