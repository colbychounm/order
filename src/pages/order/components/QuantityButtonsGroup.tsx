import { AddBox, IndeterminateCheckBoxOutlined } from '@mui/icons-material';
import { IconButton, Stack, Typography, useTheme } from '@mui/material';

interface QuantityButtonsGroupProps {
  quantity: number;
  onIncreaseButtonClick: VoidFunction;
  onDecreaseButtonClick: VoidFunction;
}

export default function QuantityButtonsGroup({
  quantity,
  onIncreaseButtonClick,
  onDecreaseButtonClick,
}: QuantityButtonsGroupProps) {
  const theme = useTheme();
  return (
    <Stack direction="row" alignItems="center" gap={2}>
      <IconButton
        style={{
          color: theme.palette.secondary.dark,
        }}
        onClick={onDecreaseButtonClick}
        disabled={quantity === 1}
      >
        <IndeterminateCheckBoxOutlined />
      </IconButton>
      <Typography>{quantity}</Typography>
      <IconButton
        style={{ color: theme.palette.primary.dark }}
        onClick={onIncreaseButtonClick}
      >
        <AddBox />
      </IconButton>
    </Stack>
  );
}
