import { useParams } from 'react-router';
import { useSuspenseQuery } from '@apollo/client/react';
import PRODUCT from '@/graphql/queries/product';
import { Box, Stack, Typography, useTheme } from '@mui/material';
import { useCallback, useMemo, useState } from 'react';
import { StickyContainer, StyledButton } from './styles';
import { currencyIconMap } from '@/constants/currency';
import QuantityButtonsGroup from './components/QuantityButtonsGroup';
import type { ComboItem } from '@/graphql/__generated__/graphql';
import type {
  ProductSelectionPageParams,
  SelectedAttributes,
  SelectedItems,
} from './types';
import {
  ComboSelectionContent,
  MultiOptionsComboSelectionContent,
  ProductSelectionContent,
} from './components/ProductSelectionContent';
import SuspenseDataRenderer from '@/components/SuspenseDataRenderer';
import PRODUCT_GENERAL_INFO from '@/graphql/queries/product-general-info';

export default function ProductSelection() {
  const theme = useTheme();
  const { productId } = useParams<ProductSelectionPageParams>();

  const {
    data: {
      product: { image, name, offers },
    },
  } = useSuspenseQuery(PRODUCT_GENERAL_INFO, {
    variables: {
      id: productId!,
    },
  });

  const currency = offers[0].currency;

  const [totalPrice, setTotalPrice] = useState<number>(offers[0].price);
  const [quantity, setQuantity] = useState<number>(1);

  const onDecreaseButtonClick = useCallback(() => {
    setQuantity((prev) => --prev);
    setTotalPrice((prev) => prev - prev / quantity);
  }, [quantity]);

  const onIncreaseButtonClick = useCallback(() => {
    setQuantity((prev) => ++prev);
    setTotalPrice((prev) => prev + prev / quantity);
  }, [quantity]);

  return (
    <Stack marginX={2} gap={2} height="100vh">
      {image && (
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          marginBottom={2}
        >
          <img height={200} width={200} src={image} alt={name} loading="lazy" />
        </Box>
      )}
      <Typography fontWeight={600}>{name}</Typography>

      <Box flex={1}>
        <SuspenseDataRenderer>
          <ItemsAttributes />
        </SuspenseDataRenderer>
      </Box>

      <StickyContainer bgcolor={theme.palette.secondary.light} marginX={-2}>
        <Stack direction="row" justifyContent="space-between">
          <Typography>
            {currencyIconMap[currency]} {totalPrice?.toLocaleString('vi-VN')}
          </Typography>

          <QuantityButtonsGroup
            quantity={quantity}
            onDecreaseButtonClick={onDecreaseButtonClick}
            onIncreaseButtonClick={onIncreaseButtonClick}
          />
        </Stack>

        <Stack direction="row" gap={2}>
          <StyledButton variant="outlined" color="inherit">
            <Typography fontSize={12}>Add to bag</Typography>
          </StyledButton>

          <StyledButton
            variant="contained"
            style={{
              backgroundColor: theme.palette.primary.dark,
              color: theme.palette.common.white,
            }}
          >
            <Typography fontSize={12}>Place the order</Typography>
          </StyledButton>
        </Stack>
      </StickyContainer>
    </Stack>
  );
}

function ItemsAttributes() {
  const { productId, type } = useParams<ProductSelectionPageParams>();

  const { isProduct, isCombo, isMultiOptionsCombo } = useMemo(
    () => ({
      isProduct: type === 'product',
      isCombo: type === 'combo',
      isMultiOptionsCombo: type === 'multi-options-combo',
    }),
    [type],
  );

  const {
    data: {
      product,
      product: { id },
    },
  } = useSuspenseQuery(PRODUCT, {
    variables: {
      id: productId!,
    },
  });

  const { productFields, comboFields } = useMemo(() => {
    let productFields;
    let comboFields;
    if (product.__typename === 'Product') {
      productFields = { ...product };
    }
    if (product.__typename === 'Combo') {
      comboFields = { ...product };
    }
    return {
      productFields,
      comboFields,
    };
  }, [product]);

  const [selectedItems, setSelectedItems] = useState<SelectedItems>(() => {
    let initialValues: SelectedItems = {};
    if (isProduct) {
      initialValues = {
        [id]:
          productFields?.attributes.reduce<SelectedAttributes>(
            (selectedAttributes, { id, values }) => {
              selectedAttributes[id] = values[0].value;

              return selectedAttributes;
            },
            {},
          ) || {},
      };
    }

    if (isCombo) {
      initialValues =
        comboFields?.items.reduce<SelectedItems>(
          (selectedItems, { options, index }) => {
            const { attributes } = options[0];

            selectedItems[index] = attributes.reduce<SelectedAttributes>(
              (selectedAttributes, { values, name }) => {
                selectedAttributes[name] = values[0].value;

                return selectedAttributes;
              },
              {},
            );

            return selectedItems;
          },
          {},
        ) || {};
    }

    if (isMultiOptionsCombo) {
      initialValues =
        comboFields?.items.reduce<SelectedItems>((selectedItems, { index }) => {
          selectedItems[index] = {};

          return selectedItems;
        }, {}) || {};
    }

    return initialValues;
  });

  if (isProduct) {
    return (
      <ProductSelectionContent
        productId={id}
        attributes={productFields?.attributes || []}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
      />
    );
  }

  if (isCombo) {
    return (
      <ComboSelectionContent
        items={comboFields?.items as ComboItem[]}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
      />
    );
  }

  if (isMultiOptionsCombo) {
    return (
      <MultiOptionsComboSelectionContent
        items={comboFields?.items as ComboItem[]}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
      />
    );
  }
}
