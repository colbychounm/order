import type { Combo, ComboProduct } from '@/graphql/__generated__/graphql';
import { Box, Stack, Typography } from '@mui/material';
import TruncatedText from '@/components/TruncatedText';
import { currencyIconMap } from '@/constants/currency';
import { useMemo } from 'react';
import { Link } from 'react-router';

export default function ComboSection({ items, name, offers }: Combo) {
  const offer = offers[0];
  const discountOffer = offers[1];
  const comboId = items[0].comboId;

  const isMultiOptionsCombo = useMemo(
    () => items.some(({ options }) => options.length > 1),
    [items],
  );

  return (
    <Link
      to={`/chagee/order/${comboId}/${isMultiOptionsCombo ? 'multi-options-combo' : 'combo'}`}
    >
      <Stack
        padding={1}
        borderRadius={2}
        gap={2}
        sx={{ backgroundColor: 'lightblue' }}
      >
        <div>
          <Stack direction="row" justifyContent="space-between">
            <TruncatedText fontSize={12}>{name}</TruncatedText>
            <Typography whiteSpace="nowrap" fontSize={12} fontWeight={600}>
              {currencyIconMap[(discountOffer || offer).currency]}{' '}
              {(discountOffer || offer).price.toLocaleString('vi-VN')}
            </Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <TruncatedText fontSize={10}>
              COMBO includes: 1 LARGE OOLONG DA HONG PAO MILK TEA + 1 LARGE
              GLUTINOUS MILK TEA + UMBRELLA - CLASSIC VERSION - PRICE AT
              409,000!
            </TruncatedText>
            {discountOffer && offer && (
              <Typography
                fontSize={12}
                style={{
                  ...(discountOffer ? { textDecoration: 'line-through' } : {}),
                }}
                whiteSpace="nowrap"
              >
                {currencyIconMap[offer.currency]}{' '}
                {offer.price.toLocaleString('vi-VN')}
              </Typography>
            )}
          </Stack>
        </div>

        <Stack
          direction="row"
          gap={1}
          overflow="auto"
          style={{ scrollbarWidth: 'none' }}
        >
          {items.map(({ options, index }) => (
            <ComboProductItem key={index} item={options[0]} />
          ))}
        </Stack>
      </Stack>
    </Link>
  );
}

function ComboProductItem({ item }: { item: ComboProduct }) {
  const { image, name } = item;

  return (
    <Stack
      flex={1}
      minWidth={100}
      borderRadius={2}
      alignItems="center"
      gap={2}
      sx={{ backgroundColor: 'white' }}
    >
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

      <Stack alignItems="center">
        <Typography variant="caption" fontSize={10} textAlign="center">
          {name}
        </Typography>
        <Typography variant="caption" fontSize={10}>
          1x
        </Typography>
      </Stack>
    </Stack>
  );
}
