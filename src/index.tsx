import ReactDOM from 'react-dom/client';
import ApolloProviderWrapper from '@/apollo/ApolloProviderWrapper';
import { RouterProvider } from 'react-router';
import router from './router';
import React from 'react';
import GlobalStyles from './components/GlobalStyles';
import ThemeProvider from './components/ThemeProvider';

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <ApolloProviderWrapper>
      <React.StrictMode>
        <ThemeProvider>
          <GlobalStyles />
          <RouterProvider router={router} />
        </ThemeProvider>
      </React.StrictMode>
    </ApolloProviderWrapper>,
  );
}
