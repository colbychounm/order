import { graphql } from '../__generated__';

const PRODUCT = graphql(`
  query Product($id: ID!) {
    product(id: $id) {
      id
      name
      image
      offers {
        currency
        id
        price
      }
      ... on Product {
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
        variants {
          id
          name
          image
          offers {
            currency
            price
            id
          }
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
      }
      ... on Combo {
        items {
          comboId
          index
          options {
            ... on Product {
              id
              name
              image
              offers {
                currency
                price
                id
              }
              attributes {
                id
                name
                values {
                  attributeId
                  label
                  value
                  offers {
                    currency
                    id
                    price
                  }
                }
              }
              customizations {
                id
                name
                values {
                  attributeId
                  label
                  value
                  offers {
                    currency
                    id
                    price
                  }
                }
              }
              variants {
                id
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
              }
            }
            ... on ProductVariant {
              id
              name
              image
              offers {
                currency
                price
                id
              }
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
            }
          }
        }
      }
    }
  }
`);

export default PRODUCT;
