import type {
  Combo,
  OrderItemInput,
  Product,
} from '@/graphql/__generated__/graphql';
import type {
  ProductSelectionType,
  SelectedAttributes,
  SelectedItems,
} from '../types';

export function toClassFormat(value: string) {
  return value
    .split(' ')
    .map((value) => value.toLowerCase())
    .join('-');
}

export function productSelectionTypes(type: ProductSelectionType) {
  return {
    isProduct: type === 'product',
    isCombo: type === 'combo',
    isMultiOptionsCombo: type === 'multi-options-combo',
  };
}

export function buildSelectedItems({
  type,
  product,
}: {
  type: ProductSelectionType;
  product: Product | Combo;
}) {
  const { isProduct, isCombo, isMultiOptionsCombo } =
    productSelectionTypes(type);

  if (isProduct && product.__typename === 'Product') {
    const fieldsToSelect = product.attributes.concat(product.customizations);
    return {
      [product.id]: [
        {
          attributes: fieldsToSelect.reduce<SelectedAttributes>(
            (selectedAttributes, { id, values }) => {
              selectedAttributes[id] = values[0].value;

              return selectedAttributes;
            },
            {},
          ),
        },
      ],
    };
  }

  if ((isMultiOptionsCombo || isCombo) && product.__typename === 'Combo') {
    return product.items.reduce<SelectedItems>(
      (selectedItems, { options, index }) => {
        selectedItems[index] = options.map(
          ({ id, attributes, customizations }) => {
            const fieldsToSelect = attributes.concat(customizations);
            return {
              optionId: id,
              attributes: fieldsToSelect.reduce<SelectedAttributes>(
                (selectedAttributes, { values, id }) => {
                  selectedAttributes[id] = values[0].value;

                  return selectedAttributes;
                },
                {},
              ),
            };
          },
        );

        return selectedItems;
      },
      {},
    );
  }

  return undefined;
}

export function buildCreateOrderItemPayload({
  __typename,
  productId,
  quantity,
  selectedItems,
}: {
  __typename: string | undefined;
  productId: string;
  quantity: number;
  selectedItems: SelectedItems;
}): OrderItemInput | undefined {
  if (__typename === 'Product') {
    return {
      productId,
      attributeValues: Object.entries(
        selectedItems[productId][0].attributes!,
      ).map(([attribute, value]) => ({
        attributeId: attribute,
        value,
      })),
      quantity,
    };
  }

  return {
    productId,
    quantity,
    comboItems: Object.entries(selectedItems).map(([itemId, options]) => {
      const selectedOption = options.find(({ isSelected }) => isSelected)!;
      return {
        productId: selectedOption.optionId!,
        index: Number(itemId),
        attributeValues: Object.entries(selectedOption.attributes!).map(
          ([attribute, value]) => ({
            attributeId: attribute,
            value,
          }),
        ),
      };
    }),
  };
}
