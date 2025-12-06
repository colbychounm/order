import { createBrowserRouter } from 'react-router';
import Home from './pages/home/Home';
import StoreDetail from './pages/order/StoreDetail';
import RootLayout from './components/RootLayout';
import OrderItemsForm from './pages/order/ProductSelection';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: ':store/order', Component: StoreDetail },
      { path: ':store/order/:productId/:type', Component: OrderItemsForm },
    ],
  },
]);

export default router;
