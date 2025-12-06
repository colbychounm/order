import styled from '@emotion/styled';
import { CheckCircle } from '@mui/icons-material';
import { Button, Stack } from '@mui/material';
import { Link } from 'react-router';

export const OverflowStack = styled(Stack)({
  overflow: 'auto',
  scrollbarWidth: 'none',
});

export const StyledLink = styled(Link)<{ $isActive: boolean }>(
  ({ $isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    height: 60,
    borderRight: '1px solid rgba(0, 0, 0, 0.2)',
    padding: '0 8px',
    fontSize: 12,
    textAlign: 'center',
    ...($isActive
      ? { fontWeight: 600, borderRight: '1px solid rgba(0, 0, 0, 1)' }
      : {}),
  }),
);

export const StyledButton = styled(Button)({
  boxShadow: 'unset',
  borderRadius: 'unset',
  padding: 12,
  flex: 1,
});

export const FixedContainer = styled(Stack)({
  gap: 16,
  position: 'fixed',
  padding: 16,
  width: '100%',
  maxWidth: 630,
  boxSizing: 'border-box',
});

export const ProductItem = styled(Stack)({
  position: 'relative',
  gap: 8,
  fontSize: 10,
  width: 120,
  alignItems: 'center',
  textAlign: 'center',
  ':hover': {
    cursor: 'pointer',
  },
});

export const StyledCheckCircleIcon = styled(CheckCircle)<{ $hidden?: boolean }>(
  ({ $hidden }) => ({
    display: $hidden ? 'none' : 'block',
    position: 'absolute',
    right: 10,
    top: 5,
  }),
);
