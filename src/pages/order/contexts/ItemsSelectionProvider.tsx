import { useCallback, useMemo, useState, type PropsWithChildren } from 'react';
import type { SelectedItems } from '../types';
import { ItemsSelectionContext } from './items-selection-context';

export default function ItemsSelectionProvider({
  children,
}: PropsWithChildren) {
  const [selectedItems, setSelectedItems] = useState<SelectedItems>();

  const setAttribute = useCallback(
    ({
      itemId,
      optionId: optionIdToUpdate,
      attribute,
    }: {
      itemId: string;
      optionId?: string;
      attribute: { key: string; value: number };
    }) => {
      setSelectedItems((prev) => {
        if (!prev) {
          return {
            [itemId]: [
              {
                optionIdToUpdate,
                attributes: { [attribute.key]: attribute.value },
              },
            ],
          };
        }

        const options = prev[itemId];

        if (!optionIdToUpdate) {
          options[0].attributes![attribute.key] = attribute.value;
          return {
            ...prev,
            [itemId]: options,
          };
        }

        const optionToUpdate = options.find(
          ({ optionId }) => optionIdToUpdate === optionId,
        );

        if (optionToUpdate) {
          optionToUpdate.attributes![attribute.key] = attribute.value;
          return {
            ...prev,
            [itemId]: options,
          };
        }
      });
    },
    [],
  );

  const getSelectedAttributes = useCallback(
    ({
      itemId,
      optionId: optionIdToFind,
    }: {
      itemId: string;
      optionId?: string;
    }) => {
      if (!selectedItems) return;

      const itemOptions = selectedItems[itemId];
      const optionToFind = itemOptions.find(
        ({ optionId }) => optionIdToFind === optionId,
      );

      if (!optionToFind) {
        return selectedItems[itemId][0]?.attributes;
      }

      return optionToFind.attributes;
    },
    [selectedItems],
  );

  const contextValue: ItemsSelectionContext = useMemo(
    () => ({
      selectedItems,
      setSelectedItems,
      setAttribute,
      getSelectedAttributes,
    }),
    [getSelectedAttributes, selectedItems, setAttribute],
  );
  return (
    <ItemsSelectionContext.Provider value={contextValue}>
      {children}
    </ItemsSelectionContext.Provider>
  );
}
