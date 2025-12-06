import { currencyIconMap } from '@/constants/currency';
import type { ProductAttribute } from '@/graphql/__generated__/graphql';
import { Button, Stack, Typography, useTheme } from '@mui/material';

export default function AttributeSelection({
  attribute,
  selectedAttribute,
  onSelectAttribute,
}: {
  attribute: ProductAttribute;
  selectedAttribute: number | undefined;
  onSelectAttribute: (value: number) => void;
}) {
  const theme = useTheme();

  return (
    <Stack gap={2}>
      <Typography fontSize={14} fontWeight={600}>
        {attribute.name}
      </Typography>
      <Stack gap={2} direction="row" flexWrap="wrap">
        {attribute.values.map(({ value, label, offers }, index) => (
          <Button
            key={index}
            variant="contained"
            style={{
              textTransform: 'none',
              backgroundColor:
                selectedAttribute === value
                  ? theme.palette.primary.light
                  : theme.palette.secondary.main,
              color:
                selectedAttribute === value
                  ? theme.palette.text.primary
                  : theme.palette.text.disabled,

              boxShadow: 'unset',
              borderRadius: 'unset',
            }}
            onClick={(event) => {
              event.stopPropagation();
              onSelectAttribute(value);
            }}
          >
            <Stack>
              <Typography
                fontSize={12}
                fontWeight={selectedAttribute === value ? 600 : 300}
                noWrap
              >
                {label}
              </Typography>

              {offers[0] && (
                <Typography fontSize={10}>
                  {currencyIconMap[offers[0].currency]}{' '}
                  {offers[0].price.toLocaleString('vi-VN')}
                </Typography>
              )}
            </Stack>
          </Button>
        ))}
      </Stack>
    </Stack>
  );
}
