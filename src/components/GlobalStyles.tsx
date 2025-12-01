import { Global } from '@emotion/react';

export default function GlobalStyles() {
  return (
    <Global
      styles={{
        a: {
          textDecoration: 'none',
          color: 'inherit',
        },
        body: {
          margin: 'unset',
        },
      }}
    />
  );
}
