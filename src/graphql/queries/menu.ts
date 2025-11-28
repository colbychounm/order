import { graphql } from '../__generated__';

const MENU = graphql(`
  query Menu($after: Cursor, $before: Cursor, $first: Int, $last: Int) {
    menu(after: $after, before: $before, first: $first, last: $last) {
      edges {
        cursor
        node {
          id
          ... on Combo {
            id
            name
            category {
              id
              name
            }
          }
          ... on Product {
            id
            name
            attributes {
              id
              name
              values {
                attributeId
                label
                offers {
                  currency
                  id
                  price
                }
                value
              }
            }
            category {
              id
              name
            }
            image
            offers {
              currency
              id
              price
            }
          }
        }
      }
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
    }
  }
`);

export default MENU;
