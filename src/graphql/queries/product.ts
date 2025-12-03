import { graphql } from '../__generated__';

const PRODUCT = graphql(`
  query Product($id: ID!) {
    product(id: $id) {
      ... on Combo {
        id
        name
        image
        items {
          comboId
          index
          options {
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
            id
            name
            image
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
        image
        offers {
          currency
          id
          price
        }
      }
    }
  }
`);

export default PRODUCT;
