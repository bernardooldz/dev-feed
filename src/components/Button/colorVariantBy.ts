import { Theme } from '@src/theme/theme';

export type ColorVariant = 'primary' | 'accent' | 'positive' | 'negative' | 'warning' | 'neutral';
export type Variant = 'ghost' | 'contained' | 'outlined';

function createVariant(theme: Theme, colorVariant: ColorVariant) {
  const isDark = theme.mode === 'dark';

  if (colorVariant === 'neutral') {
    return {
      contained: {
        backgroundColor: isDark ? '#262626' : '#262626',
        color: '#FFFFFF',
        hover: {
          backgroundColor: isDark ? '#333333' : '#404040',
        },
        focus: {
          backgroundColor: '#171717',
        },
      },
      outlined: {
        border: '1px solid',
        backgroundColor: 'transparent',
        color: theme.surface.textPrimary,
        borderColor: theme.surface.border,
        hover: {
          backgroundColor: theme.surface.cardMuted,
        },
        focus: {
          backgroundColor: theme.surface.cardMuted,
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: theme.surface.textPrimary,
        hover: {
          backgroundColor: theme.surface.cardMuted,
        },
        focus: {
          backgroundColor: theme.surface.cardMuted,
        },
      },
    };
  }

  return {
    contained: {
      backgroundColor: isDark ? theme.colors[colorVariant].x400 : theme.colors[colorVariant].x500,
      color: '#FFFFFF',
      hover: {
        backgroundColor: isDark ? theme.colors[colorVariant].x300 : theme.colors[colorVariant].x400,
      },
      focus: {
        backgroundColor: theme.colors[colorVariant].x600,
      },
    },
    outlined: {
      border: '1px solid',
      backgroundColor: 'transparent',
      color: isDark ? theme.colors[colorVariant].x300 : theme.colors[colorVariant].x500,
      borderColor: isDark ? theme.colors[colorVariant].x400 : theme.colors[colorVariant].x400,
      hover: {
        backgroundColor: isDark ? 'rgba(30, 136, 229, 0.12)' : theme.colors[colorVariant].x050,
      },
      focus: {
        backgroundColor: isDark ? 'rgba(30, 136, 229, 0.2)' : theme.colors[colorVariant].x100,
      },
    },
    ghost: {
      backgroundColor: 'transparent',
      color: isDark ? theme.colors[colorVariant].x300 : theme.colors[colorVariant].x500,
      hover: {
        backgroundColor: isDark ? 'rgba(30, 136, 229, 0.12)' : theme.colors[colorVariant].x050,
      },
      focus: {
        backgroundColor: isDark ? 'rgba(30, 136, 229, 0.2)' : theme.colors[colorVariant].x100,
      },
    },
  };
}

export function colorVariantBy(theme: Theme, colorVariant: ColorVariant, variant: Variant) {
  const styles = {
    primary: createVariant(theme, 'primary'),
    accent: createVariant(theme, 'accent'),
    positive: createVariant(theme, 'positive'),
    negative: createVariant(theme, 'negative'),
    warning: createVariant(theme, 'warning'),
    neutral: createVariant(theme, 'neutral'),
  };

  return styles[colorVariant][variant];
}
