import { createContext, type Dispatch } from 'react';
import type { SelectedAttributes, SelectedItems } from '../types';

export type ItemsSelectionContext = {
  selectedItems: SelectedItems | undefined;
  setSelectedItems: Dispatch<React.SetStateAction<SelectedItems | undefined>>;
  setAttribute: ({
    itemId,
    optionId,
    attribute,
  }: {
    itemId: string;
    optionId?: string | undefined;
    attribute: { key: string; value: number };
  }) => void;
  getSelectedAttributes: ({
    itemId,
    optionId,
  }: {
    itemId: string;
    optionId?: string | undefined;
  }) => SelectedAttributes | undefined;
};

export const ItemsSelectionContext = createContext<
  ItemsSelectionContext | undefined
>(undefined);
