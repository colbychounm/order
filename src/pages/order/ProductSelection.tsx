import { useNavigate, useParams } from 'react-router';
import { useMutation, useSuspenseQuery } from '@apollo/client/react';
import PRODUCT from '@/graphql/queries/product';
import { Box, Stack, Typography, useTheme } from '@mui/material';
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { FixedContainer, StyledButton } from './styles';
import { currencyIconMap } from '@/constants/currency';
import QuantityButtonsGroup from './components/QuantityButtonsGroup';
import type {
  Combo,
  ComboItem,
  Product,
} from '@/graphql/__generated__/graphql';
import type { ProductSelectionPageParams, SelectedItems } from './types';
import {
  ComboSelectionContent,
  MultiOptionsComboSelectionContent,
  ProductSelectionContent,
} from './components/ProductSelectionContent';
import SuspenseDataRenderer from '@/components/SuspenseDataRenderer';
import PRODUCT_GENERAL_INFO from '@/graphql/queries/product-general-info';
import ItemsSelectionProvider from './contexts/ItemsSelectionProvider';
import { ItemsSelectionContext } from './contexts/items-selection-context';
import {
  buildCreateOrderItemPayload,
  buildSelectedItems,
  productSelectionTypes,
} from './utils';
import CREATE_ORDER_ITEM from '@/graphql/mutations/create-order-item';

export default function OrderItemsForm() {
  return (
    <ItemsSelectionProvider>
      <ProductSelection />
    </ItemsSelectionProvider>
  );
}

function ProductSelection() {
  const theme = useTheme();
  const { productId } = useParams<ProductSelectionPageParams>();
  const { setSelectedItems, selectedItems } = useContext(
    ItemsSelectionContext,
  )!;
  const navigate = useNavigate();

  const {
    data: {
      product,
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

  const [createOrderItem] = useMutation(CREATE_ORDER_ITEM);

  const onAddToBag = useCallback(
    ({
      selectedItems,
      quantity,
    }: {
      selectedItems: SelectedItems | undefined;
      quantity: number;
    }) => {
      if (!selectedItems) return;

      const payload = buildCreateOrderItemPayload({
        __typename: product.__typename,
        productId: productId!,
        quantity,
        selectedItems,
      });

      if (payload) {
        createOrderItem({
          variables: { input: payload },
          update: (cache, { data }) => {
            cache.modify({
              fields: {
                cart(existingValue = []) {
                  return [...existingValue, data];
                },
              },
            });

            navigate('/chagee/order');
          },
        });
      }
    },
    [createOrderItem, navigate, product.__typename, productId],
  );

  return (
    <Stack width="100%">
      <Stack marginX={2} gap={2} height="100vh">
        {image && (
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            marginBottom={2}
          >
            <img
              height={200}
              width={200}
              src={image}
              alt={name || 'Product image'}
              loading="lazy"
            />
          </Box>
        )}
        <Typography fontWeight={600}>{name}</Typography>

        <Box flex={1}>
          <SuspenseDataRenderer>
            <ItemsAttributes setSelectedItems={setSelectedItems} />
          </SuspenseDataRenderer>
        </Box>
      </Stack>

      <FixedContainer bgcolor={theme.palette.secondary.light} bottom={0}>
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
          <StyledButton
            variant="outlined"
            color="inherit"
            onClick={() => {
              onAddToBag({ selectedItems, quantity });
            }}
          >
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
      </FixedContainer>
    </Stack>
  );
}

function ItemsAttributes({
  setSelectedItems,
}: {
  setSelectedItems: Dispatch<SetStateAction<SelectedItems | undefined>>;
}) {
  const { productId, type } = useParams<ProductSelectionPageParams>();

  const { isProduct, isCombo, isMultiOptionsCombo } = useMemo(
    () => productSelectionTypes(type!),
    [type],
  );

  const {
    data: { product },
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

  useEffect(() => {
    const initialValues = buildSelectedItems({
      type: type!,
      product: product as Product | Combo,
    });

    setSelectedItems(initialValues);
  }, [product, setSelectedItems, type]);

  if (isProduct && productFields) {
    const { id, attributes, customizations } = productFields;

    return (
      <ProductSelectionContent
        id={id}
        attributes={attributes}
        customizations={customizations}
      />
    );
  }

  if (isCombo && comboFields) {
    const { items } = comboFields;

    return <ComboSelectionContent items={items as ComboItem[]} />;
  }

  if (isMultiOptionsCombo && comboFields) {
    const { items } = comboFields;

    return <MultiOptionsComboSelectionContent items={items as ComboItem[]} />;
  }
}
