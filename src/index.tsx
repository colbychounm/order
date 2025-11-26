import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ApolloProviderWrapper from '@/apollo/ApolloProviderWrapper';

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <ApolloProviderWrapper>
      <React.StrictMode>
        <App />
      </React.StrictMode>
    </ApolloProviderWrapper>,
  );
}
