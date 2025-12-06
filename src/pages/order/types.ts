export type ProductSelectionType = 'product' | 'combo' | 'multi-options-combo';

export type SelectedAttributes = {
  [attribute: string]: number;
};

type Option = {
  optionId?: string;
  isSelected?: boolean;
  attributes: SelectedAttributes | undefined;
};

export type SelectedItems = {
  [itemId: string]: Option[];
};

export type ProductSelectionPageParams = {
  productId: string;
  type: ProductSelectionType;
};
