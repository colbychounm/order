import type { Product } from '@/graphql/__generated__/graphql';
import { Box, IconButton, Stack, Typography, useTheme } from '@mui/material';
import { AddBox } from '@mui/icons-material';
import { currencyIconMap } from '@/constants/currency';
import { Link } from 'react-router';

export default function ProductItem({ product }: { product: Product }) {
  const theme = useTheme();
  const { image, name, offers } = product;
  const offer = offers[0];
  const discountOffer = offers[1];

  return (
    <Link to={`/chagee/order/${product.id}/product`}>
      <Stack direction="row" gap={1}>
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
                    ...(discountOffer
                      ? { textDecoration: 'line-through' }
                      : {}),
                  }}
                >
                  {currencyIconMap[offer.currency]}{' '}
                  {offer.price.toLocaleString('vi-VN')}
                </Typography>
              )}
            </Box>
            <IconButton
              style={{ padding: 'unset', color: theme.palette.primary.dark }}
            >
              <AddBox />
            </IconButton>
          </Stack>
        </Stack>
      </Stack>
    </Link>
  );
}
