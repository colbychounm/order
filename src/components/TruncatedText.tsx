import { Typography, type TypographyProps } from '@mui/material';
import type { CSSProperties } from '@mui/material/styles';
import { useMemo, type PropsWithChildren } from 'react';

interface TruncatedTextProps extends TypographyProps {
  mode?: 'single-line' | 'multi-line';
  maxLines?: number;
}

export default function TruncatedText({
  children,
  mode = 'single-line',
  maxLines = 3,
  ...props
}: PropsWithChildren<TruncatedTextProps>) {
  const styleProps: CSSProperties = useMemo(() => {
    const defaultProps = {
      textOverflow: 'ellipsis',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
    };

    return mode === 'single-line'
      ? defaultProps
      : {
          ...defaultProps,
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': maxLines,
        };
  }, [maxLines, mode]);

  return (
    <Typography style={styleProps} {...props}>
      {children}
    </Typography>
  );
}
