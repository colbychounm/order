import { createBrowserRouter } from 'react-router';
import Home from './pages/home/Home';
import Order from './pages/order/Order';
import StoresList from './pages/order/StoresList';
import StoreDetail from './pages/order/StoreDetail';
import RootLayout from './components/RootLayout';
import ProductSelection from './pages/order/ProductSelection';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      {
        path: 'order',
        Component: Order,
      },
    ],
  },
  {
    path: '/order/stores',
    Component: RootLayout,
    children: [
      { index: true, Component: StoresList },
      { path: ':store', Component: StoreDetail },
      { path: ':store/:productId/:type', Component: ProductSelection },
    ],
  },
]);

export default router;
