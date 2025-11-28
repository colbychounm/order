import { Outlet } from 'react-router';
import SuspenseDataRenderer from './SuspenseDataRenderer';

export default function RootLayout() {
  return (
    <SuspenseDataRenderer>
      Root layout
      <Outlet />
    </SuspenseDataRenderer>
  );
}
