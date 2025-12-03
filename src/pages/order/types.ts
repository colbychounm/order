export type ProductSelectionType = 'product' | 'combo' | 'multi-options-combo';

export type SelectedAttributes = {
  [attribute: string]: number;
};

export type SelectedItems = {
  [item: string]: SelectedAttributes;
};

export type ProductSelectionPageParams = {
  productId: string;
  type: ProductSelectionType;
};
