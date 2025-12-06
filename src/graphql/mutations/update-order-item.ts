import { graphql } from '../__generated__';

const UPDATE_ORDER_ITEM = graphql(`
  mutation UpdateOrderItem($id: ID!, $input: OrderItemInput!) {
    updateOrderItem(id: $id, input: $input) {
      id
      quantity
      createdAt
      updatedAt
      ... on OrderCombo {
        items {
          ... on OrderProduct {
            attributes {
              id
              name
              values {
                attributeId
                label
                offers {
                  price
                  currency
                  id
                }
                value
              }
            }
            customizations {
              id
              name
              values {
                attributeId
                label
                offers {
                  price
                  id
                  currency
                }
                value
              }
            }
          }
          ... on OrderProductVariant {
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
            customizations {
              name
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
            }
          }
        }
        product {
          id
          image
          name
        }
      }
      ... on OrderProduct {
        attributes {
          id
          name
          values {
            attributeId
            label
            offers {
              id
              currency
              price
            }
            value
          }
        }
        customizations {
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
        product {
          id
          image
          name
        }
      }
      ... on OrderProductVariant {
        attributes {
          name
          id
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
        customizations {
          id
          name
          values {
            attributeId
            value
            label
            offers {
              price
              id
              currency
            }
          }
        }
        product {
          id
          image
          name
        }
      }
    }
  }
`);

export default UPDATE_ORDER_ITEM;
