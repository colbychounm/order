import { Box, Drawer, Stack, Typography, useTheme } from '@mui/material';
import { useContext, useMemo, useState } from 'react';
import {
  OverflowStack,
  ProductItem,
  StyledButton,
  StyledCheckCircleIcon,
} from '../styles';

import type {
  ComboItem,
  ComboProduct,
  ProductAttribute,
} from '@/graphql/__generated__/graphql';
import AttributeSelection from './AttributeSelection';
import { ItemsSelectionContext } from '../contexts/items-selection-context';
import { CheckCircle, CircleOutlined } from '@mui/icons-material';

export function ProductSelectionContent({
  id,
  attributes,
  customizations,
}: {
  id: string;
  attributes: ProductAttribute[];
  customizations: ProductAttribute[];
}) {
  const { getSelectedAttributes, setAttribute } = useContext(
    ItemsSelectionContext,
  )!;

  const fieldsToSelect = useMemo(
    () => attributes.concat(customizations),
    [attributes, customizations],
  );

  const selectedAttribute = useMemo(
    () => getSelectedAttributes({ itemId: id }),
    [id, getSelectedAttributes],
  );

  return (
    !!fieldsToSelect.length && (
      <Stack gap={4}>
        {fieldsToSelect.map((attribute, index) => (
          <AttributeSelection
            key={index}
            attribute={attribute}
            selectedAttribute={selectedAttribute?.[attribute.id]}
            onSelectAttribute={(value: number) => {
              setAttribute({
                itemId: id,
                attribute: { key: attribute.id, value },
              });
            }}
          />
        ))}
      </Stack>
    )
  );
}

export function ComboSelectionContent({ items }: { items: ComboItem[] }) {
  const { getSelectedAttributes, setAttribute } = useContext(
    ItemsSelectionContext,
  )!;
  const [currentIndex, setCurrentIndex] = useState(0);

  const fieldsToSelect = useMemo(() => {
    const currentItem = items.find(({ index }) => index === currentIndex);
    const attributes = currentItem?.options[0].attributes || [];
    const customizations = currentItem?.options[0].customizations || [];

    return attributes.concat(customizations);
  }, [currentIndex, items]);

  const selectedAttribute = useMemo(
    () => getSelectedAttributes({ itemId: currentIndex.toString() }),
    [currentIndex, getSelectedAttributes],
  );

  return (
    <Stack gap={4}>
      <Typography fontWeight={600} fontSize={14}>
        ITEMS ({currentIndex + 1}/{items.length})
      </Typography>

      <OverflowStack direction="row" gap={2}>
        {items.map(({ index, options }) => {
          const { name, image } = options[0];
          const isSelected = currentIndex === index;
          return (
            <ProductItem onClick={() => setCurrentIndex(index)}>
              <Box width={80} height={80}>
                {image && (
                  <img
                    width={80}
                    height={80}
                    src={image}
                    alt={name || 'Product image'}
                    loading="lazy"
                  />
                )}
              </Box>
              <Typography fontSize={10}>{name}</Typography>
              1x
              <StyledCheckCircleIcon $hidden={!isSelected} />
            </ProductItem>
          );
        })}
      </OverflowStack>

      {!!fieldsToSelect.length && (
        <Stack gap={4}>
          {fieldsToSelect.map((attribute, index) => (
            <AttributeSelection
              key={index}
              attribute={attribute}
              selectedAttribute={selectedAttribute?.[attribute.id]}
              onSelectAttribute={(value: number) => {
                setAttribute({
                  itemId: currentIndex.toString(),
                  attribute: { key: attribute.id, value },
                });
              }}
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
}

type ComboProductState = {
  index: number;
  product: ComboProduct;
};

export function MultiOptionsComboSelectionContent({
  items,
}: {
  items: ComboItem[];
}) {
  const theme = useTheme();
  const {
    getSelectedAttributes,
    setAttribute,
    setSelectedItems,
    selectedItems,
  } = useContext(ItemsSelectionContext)!;
  const [currentOption, setCurrentOption] = useState<ComboProductState>();

  const fieldsToSelect = useMemo(() => {
    const attributes = currentOption?.product.attributes || [];
    const customizations = currentOption?.product.customizations || [];

    return attributes.concat(customizations);
  }, [currentOption]);

  return (
    <Stack gap={4}>
      {items.map(({ index, options }) => {
        return (
          <>
            <Typography fontWeight={600} fontSize={14}>
              Please select 1
            </Typography>

            <OverflowStack direction="row" gap={2}>
              {options.map((option) => {
                const isChecked = selectedItems?.[index]?.find(
                  ({ optionId }) => optionId === option.id,
                )?.isSelected;

                return (
                  <Box key={option.id} position="relative">
                    <ProductItem
                      onClick={() => {
                        if (option.attributes.length) {
                          setCurrentOption({ index, product: option });
                        } else {
                          setSelectedItems((prev) => {
                            return {
                              ...prev,
                              [index]: prev?.[index]?.map((item) => ({
                                ...item,
                                isSelected: item.optionId === option.id,
                              })),
                            };
                          });
                        }
                      }}
                    >
                      {isChecked ? <CheckCircle /> : <CircleOutlined />}
                      <Box width={80} height={80}>
                        {option.image && (
                          <img
                            width={80}
                            height={80}
                            src={option.image}
                            alt={option.name || 'Product image'}
                            loading="lazy"
                          />
                        )}
                      </Box>
                      <Typography fontSize={10}>{option.name}</Typography>
                    </ProductItem>
                  </Box>
                );
              })}
            </OverflowStack>
          </>
        );
      })}

      <Drawer
        open={!!currentOption}
        onClose={() => setCurrentOption(undefined)}
        anchor="bottom"
      >
        {currentOption && (
          <Stack padding={2} gap={4}>
            <OverflowStack gap={4}>
              <Typography fontSize={14} fontWeight={600}>
                {currentOption.product.name}
              </Typography>
              {fieldsToSelect.map((attribute, index) => (
                <AttributeSelection
                  key={index}
                  attribute={attribute}
                  selectedAttribute={
                    getSelectedAttributes({
                      itemId: currentOption.index.toString(),
                      optionId: currentOption.product.id,
                    })?.[attribute.id]
                  }
                  onSelectAttribute={(value: number) => {
                    setAttribute({
                      itemId: currentOption.index.toString(),
                      optionId: currentOption.product.id,
                      attribute: { key: attribute.id, value },
                    });
                  }}
                />
              ))}
            </OverflowStack>
            <StyledButton
              style={{
                backgroundColor: theme.palette.primary.dark,
                color: theme.palette.common.white,
              }}
              onClick={() => {
                setSelectedItems((prev) => {
                  const options = prev?.[currentOption.index];

                  return {
                    ...prev,
                    [currentOption.index]: options?.map((option) => ({
                      ...option,
                      isSelected: option.optionId === currentOption.product.id,
                    })),
                  };
                });
                setCurrentOption(undefined);
              }}
            >
              Confirm
            </StyledButton>
          </Stack>
        )}
      </Drawer>
    </Stack>
  );
}
