import { graphql } from '../__generated__';

export const CATEGORIES = graphql(`
  query Categories {
    categories {
      id
      name
    }
  }
`);
