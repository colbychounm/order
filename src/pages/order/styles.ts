import styled from '@emotion/styled';
import { Stack } from '@mui/material';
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
