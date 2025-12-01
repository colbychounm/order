import type { Product } from '@/graphql/__generated__/graphql';
import { Box, IconButton, Stack, Typography } from '@mui/material';
import { AddBox } from '@mui/icons-material';
import { currencyIconMap } from '@/constants/currency';

export default function ProductItem({ item }: { item: Product }) {
  const { image, name, offers } = item;
  const offer = offers[0];
  const discountOffer = offers[1];

  return (
    <Stack
      component="a"
      href={`/order/stores/1/${item.id}`}
      direction="row"
      gap={1}
    >
      {image ? (
        <img width={80} height={80} src={image} alt={name} loading="lazy" />
      ) : (
        <Box width={80} height={80} />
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
          <Box gap={1}>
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
          </Box>
          <IconButton style={{ padding: 'unset' }}>
            <AddBox />
          </IconButton>
        </Stack>
      </Stack>
    </Stack>
  );
}
