import { graphql } from '../__generated__';

const MENU = graphql(`
  query Menu($after: Cursor, $before: Cursor, $first: Int, $last: Int) {
    menu(after: $after, before: $before, last: $last, first: $first) {
      edges {
        node {
          id
          ... on Combo {
            id
            name
            category {
              id
              name
            }
            items {
              options {
                image
                id
                name
              }
            }
            offers {
              currency
              id
              price
            }
          }
          ... on Product {
            id
            name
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
    }
  }
`);

export default MENU;
