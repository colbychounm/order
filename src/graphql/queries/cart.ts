import { graphql } from '../__generated__';

const CART = graphql(`
  query Cart {
    cart {
      ... on OrderProduct {
        id
        name
        attributes {
          id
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
          name
        }
        quantity
        productId
        createdAt
        updatedAt
      }
    }
  }
`);

export default CART;
