import { graphql } from '../__generated__';

const DELETE_ORDER_ITEM = graphql(`
  mutation DeleteOrderItem($id: ID!) {
    deleteOrderItem(id: $id)
  }
`);

export default DELETE_ORDER_ITEM;
