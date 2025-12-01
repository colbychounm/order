import ReactDOM from 'react-dom/client';
import ApolloProviderWrapper from '@/apollo/ApolloProviderWrapper';
import { RouterProvider } from 'react-router';
import router from './router';
import React from 'react';
import GlobalStyles from './components/GlobalStyles';

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <ApolloProviderWrapper>
      <React.StrictMode>
        <GlobalStyles />
        <RouterProvider router={router} />
      </React.StrictMode>
    </ApolloProviderWrapper>,
  );
}
