import { graphql } from '../__generated__';

const UPDATE_ORDER_ITEM = graphql(`
  mutation UpdateOrderItem($id: ID!, $input: OrderItemInput!) {
    updateOrderItem(id: $id, input: $input) {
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
              id
              price
            }
            value
          }
        }
        productId
        quantity
        createdAt
        updatedAt
      }
    }
  }
`);

export default UPDATE_ORDER_ITEM;
