import { currencyIconMap } from '@/constants/currency';
import { DeleteOutline } from '@mui/icons-material';
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormGroup,
  Stack,
  Typography,
} from '@mui/material';
import { useCallback, useMemo, useState } from 'react';
import QuantityButtonsGroup from './QuantityButtonsGroup';
import CheckBoxRounded from '@/components/CheckBoxRounded';
import { useMutation, useSuspenseQuery } from '@apollo/client/react';
import CART from '@/graphql/queries/cart';
import UPDATE_ORDER_ITEM from '@/graphql/mutations/update-order-item';
import DELETE_ORDER_ITEM from '@/graphql/mutations/delete-order-item';
import { gql, type Reference } from '@apollo/client';
import type { Offer } from '@/graphql/__generated__/graphql';

type ItemsCart = {
  [id: string]: boolean;
};

export default function Cart() {
  const {
    data: { cart },
  } = useSuspenseQuery(CART);

  const [updateOrderItem] = useMutation(UPDATE_ORDER_ITEM);
  const [deleteOrderItem] = useMutation(DELETE_ORDER_ITEM);

  const [checkedState, setCheckedState] = useState(
    cart.reduce<ItemsCart>((checkedState, { id }) => {
      checkedState[id] = true;
      return checkedState;
    }, {}),
  );

  const totalCheckedItems = Object.values(checkedState).filter(Boolean).length;
  const isCheckAll = Object.values(checkedState).every(Boolean);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCheckedState({
      ...checkedState,
      [event.target.name]: event.target.checked,
    });
  };

  const increaseQuantity = useCallback(
    (id: string) => {
      const item = cart.find(({ id: itemId }) => itemId === id);
      if (!item) return;

      updateOrderItem({
        variables: {
          id,
          input: { productId: item.id, quantity: item.quantity + 1 },
        },
        optimisticResponse: {
          updateOrderItem: {
            ...item,
            quantity: item.quantity + 1,
          },
        },
        update: (cache) => {
          cache.writeFragment({
            id: cache.identify(item),
            fragment: gql`
              fragment OrderProductFragment on OrderProduct {
                quantity
              }
            `,
            data: {
              quantity: item.quantity + 1,
            },
          });
        },
      });
    },
    [cart, updateOrderItem],
  );

  const decreaseQuantity = useCallback(
    (id: string) => {
      const item = cart.find(({ id: itemId }) => itemId === id);
      if (!item) return;

      if (item.quantity === 1) {
        deleteOrderItem({
          variables: { id },
          update: (cache) => {
            cache.modify({
              fields: {
                cart(existingValue = [], { readField }) {
                  return existingValue.filter(
                    (item: Reference) => readField('id', item) !== id,
                  );
                },
              },
            });

            cache.gc();

            setCheckedState((prev) => {
              delete prev[id];
              return prev;
            });
          },
        });
        return;
      }

      updateOrderItem({
        variables: {
          id,
          input: { productId: item.id, quantity: item.quantity - 1 },
        },
        optimisticResponse: {
          updateOrderItem: {
            ...item,
            quantity: item.quantity + 1,
          },
        },
        update: (cache) => {
          cache.writeFragment({
            id: cache.identify(item),
            fragment: gql`
              fragment OrderProductFragment on OrderProduct {
                quantity
              }
            `,
            data: {
              quantity: item.quantity - 1,
            },
          });
        },
      });
    },
    [cart, deleteOrderItem, updateOrderItem],
  );

  const handleEmptyCart = useCallback(() => {}, []);

  return (
    <FormControl sx={{ m: 3 }} component="fieldset" variant="standard">
      <FormGroup>
        <Stack direction="row" justifyContent="space-between">
          <FormControlLabel
            control={
              <CheckBoxRounded checked={isCheckAll} onChange={handleChange} />
            }
            label={`${totalCheckedItems} ITEMS`}
            slotProps={{
              typography: {
                fontSize: 14,
                fontWeight: 600,
              },
            }}
          />
          <Button
            color="inherit"
            size="small"
            style={{ textTransform: 'none' }}
            onClick={handleEmptyCart}
          >
            Empty
            <DeleteOutline fontSize="small" />
          </Button>
        </Stack>

        <Stack gap={2}>
          {cart.map((orderProduct, index) => (
            <Stack direction="row" key={index}>
              <FormControlLabel
                control={
                  <CheckBoxRounded
                    checked={isCheckAll}
                    onChange={handleChange}
                    name={orderProduct.id}
                  />
                }
                label=""
              />
              <CartItem
                id={orderProduct.id}
                name={orderProduct.product.name!}
                quantity={orderProduct.quantity}
                image={orderProduct.product.image!}
                offers={orderProduct.product.offers}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
              />
            </Stack>
          ))}
        </Stack>
      </FormGroup>
    </FormControl>
  );
}

interface CartItemProps {
  name: string;
  quantity: number;
  id: string;
  image: string;
  offers: Offer[];
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
}

function CartItem({
  name,
  quantity,
  id,
  image,
  offers,
  increaseQuantity,
  decreaseQuantity,
}: CartItemProps) {
  const { offer, discountOffer } = useMemo(
    () => ({ offer: offers[0], discountOffer: offers[1] }),
    [offers],
  );

  return (
    <Stack direction="row" gap={1} flex={1}>
      {image ? (
        <img
          width={40}
          height={40}
          src={image}
          alt={name || 'Product image'}
          loading="lazy"
        />
      ) : (
        <Box width={40} height={40} />
      )}

      <Stack flex={1} minHeight={80} justifyContent="space-between">
        <Typography fontWeight={600} fontSize={12}>
          {name}
        </Typography>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack direction="row" gap={1}>
            {discountOffer && (
              <Typography fontSize={12}>
                {currencyIconMap[discountOffer.currency]}{' '}
                {discountOffer.price.toLocaleString('vi-VN')}
              </Typography>
            )}
            {offer && (
              <Typography
                fontSize={12}
                style={{
                  ...(discountOffer ? { textDecoration: 'line-through' } : {}),
                }}
              >
                {currencyIconMap[offer.currency]}{' '}
                {offer.price.toLocaleString('vi-VN')}
              </Typography>
            )}
          </Stack>
          <QuantityButtonsGroup
            quantity={quantity}
            onIncreaseButtonClick={() => {
              increaseQuantity(id);
            }}
            onDecreaseButtonClick={() => {
              decreaseQuantity(id);
            }}
          />
        </Stack>
      </Stack>
    </Stack>
  );
}
