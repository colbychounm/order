import { CheckCircle, CircleOutlined } from '@mui/icons-material';
import { Checkbox, useTheme, type CheckboxProps } from '@mui/material';

export default function CheckBoxRounded(props: CheckboxProps) {
  const theme = useTheme();

  return (
    <Checkbox
      {...props}
      focusRipple={false}
      checkedIcon={
        <CheckCircle style={{ color: theme.palette.primary.dark }} />
      }
      icon={<CircleOutlined style={{ color: theme.palette.primary.dark }} />}
    />
  );
}
