import { graphql } from '../__generated__';

const CART = graphql(`
  query Cart {
    cart {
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
          offers {
            price
            id
            currency
          }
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
          offers {
            price
            id
            currency
          }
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
          offers {
            price
            id
            currency
          }
        }
      }
    }
  }
`);

export default CART;
