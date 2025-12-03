import { InMemoryCache } from '@apollo/client';
import { relayStylePagination } from '@apollo/client/utilities';
import { possibleTypes } from '@/graphql/__generated__/possibleTypes.json';

const cache = new InMemoryCache({
  possibleTypes,
  typePolicies: {
    Query: {
      fields: {
        products: relayStylePagination(),
        product: {
          read(_, { args, toReference }) {
            if (args?.id) {
              const productRef = toReference({
                __typename: 'Product',
                id: args?.id,
              });

              if (productRef) return productRef;

              const comboRef = toReference({
                __typename: 'Combo',
                id: args?.id,
              });

              if (comboRef) return comboRef;
            }

            return undefined;
          },
        },
      },
    },
  },
});

export default cache;
