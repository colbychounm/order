import { currencyIconMap } from '@/constants/currency';
import { useSuspenseQuery } from '@apollo/client/react';
import {
  AddBox,
  IndeterminateCheckBoxOutlined,
  RadioButtonCheckedOutlined,
  RadioButtonUncheckedOutlined,
} from '@mui/icons-material';
import {
  Badge,
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useParams } from 'react-router';
import COMBO from '@/graphql/queries/combo';
import AttributeSelection from './AttributeSelection';
import { OverflowStack } from '../styles';

type SelectedAttributes = {
  [attribute: string]: number;
};

type SelectedItems = {
  [item: string]: SelectedAttributes;
};

export default function MultiOptionsComboDetail() {
  const theme = useTheme();

  const { productId } = useParams<{ productId: string }>();

  const {
    data: {
      combo: { name, offers, items },
    },
  } = useSuspenseQuery(COMBO, {
    variables: {
      id: productId!,
    },
  });

  const currency = offers[0].currency;

  const [currentItemOption, setCurrentItemOption] = useState<{
    [item: number]: string;
  }>({});
  const [selectedItems, setSelectedItems] = useState<SelectedItems>({});
  const [totalPrice, setTotalPrice] = useState<number>(offers[0].price);
  const [quantity, setQuantity] = useState<number>(1);

  const image = items[1].options[0].image;
  const currentSelectItem = useMemo(
    () =>
      items.find(({ index }) =>
        Object.keys(currentItemOption).includes(index.toString()),
      ),
    [currentItemOption, items],
  );
  const currentSelectOption = useMemo(
    () =>
      currentSelectItem?.options.find(
        ({ id }) => currentItemOption[currentSelectItem.index] === id,
      ),
    [currentSelectItem, currentItemOption],
  );

  return (
    <Stack>
      {image && <img height={250} src={image} alt={name} loading="lazy" />}

      <Stack gap={2} margin={2}>
        <Stack direction="row" gap={2} alignItems="center">
          <Typography fontWeight={600}>{name}</Typography>
          <Chip
            label="Combo"
            style={{ backgroundColor: theme.palette.primary.light }}
          />
        </Stack>
        {items.map(({ index, options }) => (
          <Stack gap={2}>
            <Typography fontWeight={600} fontSize={14}>
              Please select 1
            </Typography>
            <OverflowStack direction="row" gap={2} minHeight={200}>
              {options.map(({ image, name, id }) => {
                const isSelected = currentItemOption[index] === id;
                return (
                  <Badge
                    overlap="circular"
                    badgeContent={
                      isSelected ? (
                        <RadioButtonCheckedOutlined />
                      ) : (
                        <RadioButtonUncheckedOutlined />
                      )
                    }
                    color="primary"
                  >
                    <Stack
                      gap={2}
                      component="button"
                      onClick={() =>
                        setCurrentItemOption((prev) => ({
                          ...prev,
                          [index]: id,
                        }))
                      }
                      fontSize={12}
                      width={150}
                      alignItems="center"
                      flexWrap="nowrap"
                      style={{ border: 'none', backgroundColor: 'unset' }}
                    >
                      {image ? (
                        <img width={80} height={80} src={image} alt={name} />
                      ) : (
                        <Box width={80} height={80} />
                      )}
                      <Typography fontSize={10}>{name}</Typography>
                      1x
                    </Stack>
                  </Badge>
                );
              })}
            </OverflowStack>
          </Stack>
        ))}

        {currentSelectItem && currentSelectOption && (
          <Stack gap={4}>
            {currentSelectOption.attributes.map((attribute, index) => (
              <AttributeSelection
                key={index}
                attribute={attribute}
                selectedAttribute={
                  selectedItems[currentSelectItem.index][attribute.name]
                }
                onSelectAttribute={(value: number) => {
                  setSelectedItems((prev) => ({
                    ...prev,
                    [currentSelectItem.index]: {
                      ...prev[currentSelectItem.index],
                      [attribute.name]: value,
                    },
                  }));
                }}
              />
            ))}
          </Stack>
        )}
      </Stack>

      <Stack
        bgcolor={theme.palette.secondary.light}
        padding={2}
        gap={2}
        position="sticky"
        bottom={0}
      >
        <Stack direction="row" justifyContent="space-between">
          <Typography>
            {currencyIconMap[currency]} {totalPrice?.toLocaleString('vi-VN')}
          </Typography>
          <Stack direction="row" alignItems="center" gap={2}>
            <IconButton
              style={{
                padding: 'unset',
                color: theme.palette.secondary.dark,
              }}
              onClick={() => {
                setQuantity((prev) => --prev);
                setTotalPrice((prev) => prev - prev / quantity);
              }}
              disabled={quantity === 1}
            >
              <IndeterminateCheckBoxOutlined />
            </IconButton>
            <Typography>{quantity}</Typography>
            <IconButton
              style={{ padding: 'unset', color: theme.palette.primary.dark }}
              onClick={() => {
                setQuantity((prev) => ++prev);
                setTotalPrice((prev) => prev + prev / quantity);
              }}
            >
              <AddBox />
            </IconButton>
          </Stack>
        </Stack>
        <Stack direction="row" gap={2}>
          <Button
            variant="outlined"
            color="inherit"
            style={{
              color: 'inherit',
              boxShadow: 'unset',
              borderRadius: 'unset',
              padding: 12,
              flex: 1,
            }}
          >
            <Typography fontSize={12}>Add to bag</Typography>
          </Button>
          <Button
            variant="contained"
            color="inherit"
            style={{
              boxShadow: 'unset',
              borderRadius: 'unset',
              backgroundColor: theme.palette.primary.dark,
              color: theme.palette.common.white,
              padding: 12,
              flex: 1,
            }}
          >
            <Typography fontSize={12}>Place the order</Typography>
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}
