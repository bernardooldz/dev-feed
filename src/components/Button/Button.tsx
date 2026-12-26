import React from 'react';
import { useTheme } from '@src/theme/ThemeProvider';
import ButtonBase, { ButtonBaseProps } from './ButtonBase';
import { ButtonSize, buttonSize } from './buttonSize';
import { ColorVariant, colorVariantBy, Variant } from './colorVariantBy';

interface ButtonProps extends ButtonBaseProps {
  fullWidth?: boolean;
  children: React.ReactNode;
  colorVariant?: ColorVariant;
  variant?: Variant;
  size?: ButtonSize;
}

export default function Button({
  styleSheet,
  children,
  fullWidth,
  colorVariant,
  variant,
  size,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  return (
    <ButtonBase
      {...props}
      styleSheet={{
        alignSelf: 'flex-start',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: '8px',
        fontWeight: '600',
        transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
        ...colorVariantBy(theme, colorVariant, variant),
        ...buttonSize[size],
        ...(fullWidth && {
          alignSelf: 'initial',
          width: '100%',
        }),
        ...styleSheet,
      }}
    >
      {children}
    </ButtonBase>
  );
}

Button.defaultProps = {
  fullWidth: false,
  size: 'md',
  variant: 'contained',
  colorVariant: 'primary',
};

Button.Base = ButtonBase;
