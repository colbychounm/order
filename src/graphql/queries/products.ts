import { graphql } from '../__generated__';

const PRODUCTS = graphql(`
  query Products {
    products {
      edges {
        node {
          ... on Combo {
            id
            name
            category {
              name
              id
            }
            image
            items {
              comboId
              options {
                id
                image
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
              name
              id
            }
            image
            offers {
              currency
              price
              id
            }
          }
        }
      }
    }
  }
`);

export default PRODUCTS;
