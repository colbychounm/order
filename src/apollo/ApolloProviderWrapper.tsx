import { ApolloClient, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import type { PropsWithChildren } from 'react';
import cache from './cache';

const client = new ApolloClient({
  link: new HttpLink({ uri: process.env.PUBLIC_SERVER_URL }),
  cache,
});

export default function ApolloProviderWrapper({ children }: PropsWithChildren) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
