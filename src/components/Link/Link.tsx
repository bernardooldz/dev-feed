import React from 'react';
import NextLink from 'next/link';
import Text from '../Text/Text';
import { StyleSheet } from '@src/theme/StyleSheet';
import { ThemeTypographyVariants } from '@src/theme/theme';
import { useTheme } from '@src/theme/ThemeProvider';

interface LinkProps {
  href: string;
  children: React.ReactNode;
  styleSheet?: StyleSheet;
  variant?: ThemeTypographyVariants;
  colorVariant?: 'primary' | 'accent' | 'neutral' | 'positive' | 'warning' | 'negative';
  colorVariantEnabled?: boolean;
  'aria-label'?: string;
  onClick?: () => void;
}

const Link = React.forwardRef(
  (
    {
      href,
      children,
      colorVariant,
      styleSheet,
      colorVariantEnabled,
      ...props
    }: LinkProps,
    ref
  ) => {
    const theme = useTheme();
    const isExternalLink =
      href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:');
    const isDark = theme.mode === 'dark';

    const palette = theme.colors[colorVariant] || theme.colors.primary;
    const currentColorSet = {
      color: isDark ? palette.x300 : palette.x500,
      hover: {
        color: isDark ? palette.x200 : palette.x400,
      },
      focus: {
        color: isDark ? palette.x400 : palette.x600,
      },
    };

    const linkProps = {
      tag: 'a',
      ref,
      children,
      href,
      styleSheet: {
        textDecoration: 'none',
        ...(colorVariantEnabled && {
          color: currentColorSet.color,
        }),
        ...styleSheet,
        hover: {
          ...styleSheet?.hover,
          ...(colorVariantEnabled && {
            color: currentColorSet.hover.color,
          }),
        },
        focus: {
          ...styleSheet?.focus,
          ...(colorVariantEnabled && {
            color: currentColorSet.focus.color,
          }),
        },
      },
      ...props,
    };

    if (isExternalLink) {
      return (
        <Text
          {...{
            target: '_blank',
            rel: 'noopener noreferrer',
            ...linkProps,
          }}
        />
      );
    }

    return (
      <NextLink href={href} passHref>
        <Text {...linkProps} />
      </NextLink>
    );
  }
);

Link.displayName = 'Link';

Link.defaultProps = {
  colorVariant: 'primary',
  colorVariantEnabled: true,
};

export default Link;
