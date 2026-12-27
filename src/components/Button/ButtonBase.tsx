import React from 'react';
import styled from 'styled-components';
import { useRipple } from 'react-use-ripple';
import { ThemeTypographyVariants } from '@src/theme/theme';
import Text from '../Text/Text';
import { StyleSheet } from '@src/theme/StyleSheet';
import { useRouter } from 'next/router';

const StyledButton = styled(Text)<any>``;

export interface ButtonBaseProps {
  href?: string;
  children: React.ReactNode;
  textVariant?: ThemeTypographyVariants;
  styleSheet?: StyleSheet;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  'aria-label'?: string;
  'aria-expanded'?: boolean;
  'aria-haspopup'?: 'menu' | 'listbox' | 'dialog' | 'true' | 'false';
  title?: string;
}

export default function ButtonBase({
  children,
  textVariant,
  styleSheet,
  href,
  onClick,
  ...props
}: ButtonBaseProps) {
  const router = useRouter();
  const ref = React.useRef();
  const isLink = Boolean(href);
  const isExternalLink = Boolean(
    href && (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:'))
  );
  const Tag = isLink ? 'a' : 'button';

  useRipple(ref, {
    animationLength: 600,
    rippleColor: 'rgba(255,255,255,0.45)',
  });

  return (
    <StyledButton
      ref={ref}
      tag={Tag}
      href={href}
      type={isLink ? undefined : 'button'}
      target={isExternalLink ? '_blank' : undefined}
      rel={isExternalLink ? 'noopener noreferrer' : undefined}
      variant={textVariant}
      styleSheet={{
        border: '0',
        backgroundColor: 'transparent',
        color: 'inherit',
        outline: '0',
        cursor: 'pointer',
        textDecoration: 'none',
        ...styleSheet,
      }}
      onClick={(event: React.MouseEvent<HTMLElement>) => {
        if (isLink && !isExternalLink && href) {
          event.preventDefault();
          router.push(href);
        }
        if (onClick) {
          onClick(event);
        }
      }}
      {...props}
    >
      {children}
    </StyledButton>
  );
}
