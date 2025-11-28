import { InMemoryCache } from '@apollo/client';
import { relayStylePagination } from '@apollo/client/utilities';
import { possibleTypes } from '@/graphql/__generated__/possibleTypes.json';

const cache = new InMemoryCache({
  possibleTypes,
  typePolicies: {
    Query: {
      fields: {
        products: relayStylePagination(),
      },
    },
  },
});

export default cache;
