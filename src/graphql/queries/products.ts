import { graphql } from '../__generated__';

const PRODUCTS = graphql(`
  query Products($after: Cursor, $before: Cursor, $first: Int, $last: Int) {
    products(after: $after, before: $before, first: $first, last: $last) {
      edges {
        node {
          id
          ... on Product {
            id
            name
            attributes {
              id
              name
              values {
                label
                attributeId
                value
              }
            }
            category {
              name
              id
            }
          }
        }
        cursor
      }
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
      __typename
    }
  }
`);

export default PRODUCTS;
