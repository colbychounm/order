import { Outlet } from 'react-router';
import SuspenseDataRenderer from './SuspenseDataRenderer';
import { Box } from '@mui/material';

export default function RootLayout() {
  return (
    <SuspenseDataRenderer>
      <Box maxWidth={630} margin="auto">
        <Outlet />
      </Box>
    </SuspenseDataRenderer>
  );
}
