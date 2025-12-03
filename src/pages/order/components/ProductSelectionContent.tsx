import { Box, Stack, Typography, useTheme } from '@mui/material';
import { useState, type Dispatch, type SetStateAction } from 'react';
import { OverflowStack, ProductItem, StyledCheckCircleIcon } from '../styles';

import type {
  ComboItem,
  ProductAttribute,
} from '@/graphql/__generated__/graphql';
import type { SelectedItems } from '../types';
import AttributeSelection from './AttributeSelection';

export function ProductSelectionContent({
  productId,
  attributes,
  selectedItems,
  setSelectedItems,
}: {
  productId: string;
  attributes: ProductAttribute[];
  selectedItems: SelectedItems;
  setSelectedItems: Dispatch<SetStateAction<SelectedItems>>;
}) {
  return (
    <Stack gap={4}>
      {attributes.map((attribute, index) => (
        <AttributeSelection
          key={index}
          attribute={attribute}
          selectedAttribute={selectedItems[productId][attribute.id]}
          onSelectAttribute={(value: number) => {
            setSelectedItems((prev) => ({
              [productId]: { ...prev[productId], [attribute.id]: value },
            }));
          }}
        />
      ))}
    </Stack>
  );
}

export function ComboSelectionContent({
  items,
  selectedItems,
  setSelectedItems,
}: {
  items: ComboItem[];
  selectedItems: SelectedItems;
  setSelectedItems: Dispatch<SetStateAction<SelectedItems>>;
}) {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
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
              {image ? (
                <img width={80} height={80} src={image} alt={name} />
              ) : (
                <Box
                  bgcolor={theme.palette.secondary.main}
                  width={80}
                  height={80}
                />
              )}
              <Typography fontSize={10}>{name}</Typography>
              1x
              <StyledCheckCircleIcon $hidden={!isSelected} />
            </ProductItem>
          );
        })}
      </OverflowStack>

      <Stack gap={4}>
        {items
          .find(({ index }) => index === currentIndex)
          ?.options[0].attributes.map((attribute, index) => (
            <AttributeSelection
              key={index}
              attribute={attribute}
              selectedAttribute={selectedItems[currentIndex][attribute.name]}
              onSelectAttribute={(value: number) => {
                setSelectedItems((prev) => ({
                  ...prev,
                  [currentIndex]: {
                    ...prev[currentIndex],
                    [attribute.name]: value,
                  },
                }));
              }}
            />
          ))}
      </Stack>
    </Stack>
  );
}

// TODO: update UI
export function MultiOptionsComboSelectionContent({
  items,
  selectedItems,
  setSelectedItems,
}: {
  items: ComboItem[];
  selectedItems: SelectedItems;
  setSelectedItems: Dispatch<SetStateAction<SelectedItems>>;
}) {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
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
              {image ? (
                <img width={80} height={80} src={image} alt={name} />
              ) : (
                <Box
                  bgcolor={theme.palette.secondary.main}
                  width={80}
                  height={80}
                />
              )}
              <Typography fontSize={10}>{name}</Typography>
              1x
              <StyledCheckCircleIcon $hidden={!isSelected} />
            </ProductItem>
          );
        })}
      </OverflowStack>

      <Stack gap={4}>
        {items
          .find(({ index }) => index === currentIndex)
          ?.options[0].attributes.map((attribute, index) => (
            <AttributeSelection
              key={index}
              attribute={attribute}
              selectedAttribute={selectedItems[currentIndex][attribute.name]}
              onSelectAttribute={(value: number) => {
                setSelectedItems((prev) => ({
                  ...prev,
                  [currentIndex]: {
                    ...prev[currentIndex],
                    [attribute.name]: value,
                  },
                }));
              }}
            />
          ))}
      </Stack>
    </Stack>
  );
}
