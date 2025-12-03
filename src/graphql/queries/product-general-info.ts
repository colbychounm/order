import { graphql } from '../__generated__';

const PRODUCT_GENERAL_INFO = graphql(`
  query ProductGeneralInfo($id: ID!) {
    product(id: $id) {
      ... on Combo {
        id
        name
        image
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
        offers {
          currency
          id
          price
        }
      }
    }
  }
`);

export default PRODUCT_GENERAL_INFO;
