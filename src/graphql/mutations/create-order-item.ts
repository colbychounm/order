import { graphql } from '../__generated__';

const CREATE_ORDER_ITEM = graphql(`
  mutation CreateOrderItem($input: OrderItemInput!) {
    createOrderItem(input: $input) {
      ... on OrderProduct {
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
              price
              id
            }
            value
          }
        }
        createdAt
        productId
        quantity
        updatedAt
      }
    }
  }
`);

export default CREATE_ORDER_ITEM;
