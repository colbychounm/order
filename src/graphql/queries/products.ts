import { graphql } from '../__generated__';

const PRODUCTS = graphql(`
  query Products {
    products {
      edges {
        cursor
        node {
          __typename
          ... on Combo {
            id
            name
            category {
              id
              name
            }
            items {
              comboId
              index
              options {
                ... on Product {
                  id
                  name
                  image
                }
                ... on ProductVariant {
                  id
                  name
                  image
                }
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
            image
            category {
              id
              name
            }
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

export default PRODUCTS;
