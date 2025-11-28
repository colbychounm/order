import React from 'react';
import ReactDOM from 'react-dom/client';
import ApolloProviderWrapper from '@/apollo/ApolloProviderWrapper';
import { RouterProvider } from 'react-router';
import router from './router';

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <ApolloProviderWrapper>
      <React.StrictMode>
        <RouterProvider router={router} />
      </React.StrictMode>
    </ApolloProviderWrapper>,
  );
}
