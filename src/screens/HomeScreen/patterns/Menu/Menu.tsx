import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Box from '@src/components/Box/Box';
import Button from '@src/components/Button/Button';
import Icon from '@src/components/Icon/Icon';
import Image from '@src/components/Image/Image';
import Link from '@src/components/Link/Link';
import Text from '@src/components/Text/Text';
import { profile } from '@src/data/profile';
import { useTheme, useThemeMode } from '@src/theme/ThemeProvider';

interface MenuProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
}

export default function Menu({
  title = profile.name,
  subtitle = `${profile.projects.length} projetos em destaque`,
  showBack = false,
}: MenuProps) {
  const theme = useTheme();
  const { isDark, toggleTheme } = useThemeMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <Box
      tag="header"
      styleSheet={{
        width: '100%',
        position: 'sticky',
        top: 0,
        zIndex: 20,
        backgroundColor: theme.surface.headerBg,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${theme.surface.border}`,
      }}
    >
      <div ref={menuContainerRef} style={{ width: '100%' }}>
      <Box
        tag="nav"
        styleSheet={{
          width: '100%',
          minHeight: '64px',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingVertical: '12px',
          paddingHorizontal: '20px',
          position: 'relative',
        }}
      >
        <Box
          styleSheet={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {showBack ? (
            <Button.Base
              href="/"
              aria-label="Voltar para o início"
              styleSheet={{
                width: '34px',
                height: '34px',
                borderRadius: '9999px',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme.surface.textPrimary,
                fontSize: '18px',
                hover: { backgroundColor: theme.surface.hoverRow },
              }}
            >
              ←
            </Button.Base>
          ) : (
            <Button.Base
              href="/"
              aria-label="Ir para o início"
              styleSheet={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: `1px solid ${theme.surface.border}`,
                alignItems: 'center',
                justifyContent: 'center',
                hover: { opacity: '0.88' },
              }}
            >
              <Image
                src="/favicon.svg?v=4"
                alt="b."
                styleSheet={{
                  width: '36px',
                  height: '36px',
                  display: 'block',
                }}
              />
            </Button.Base>
          )}

          <Box styleSheet={{ gap: '1px' }}>
            <Text
              tag="span"
              styleSheet={{
                color: theme.surface.textPrimary,
                fontSize: '17px',
                fontWeight: '700',
                lineHeight: '1.2',
              }}
            >
              {title}
            </Text>
            <Text
              tag="span"
              styleSheet={{
                color: theme.surface.textSecondary,
                fontSize: '12px',
                lineHeight: '1.2',
              }}
            >
              {subtitle}
            </Text>
          </Box>
        </Box>

        <Box styleSheet={{ flexDirection: 'row', alignItems: 'center', gap: '4px' }}>
          <Button.Base
            onClick={toggleTheme}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Modo claro' : 'Modo escuro (Lights Out)'}
            styleSheet={{
              width: '34px',
              height: '34px',
              borderRadius: '9999px',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.surface.textPrimary,
              hover: { backgroundColor: theme.surface.hoverRow },
            }}
          >
            <Icon name={isDark ? 'sun' : 'moon'} size="sm" />
          </Button.Base>

          <Button.Base
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            title="Menu"
            styleSheet={{
              width: '34px',
              height: '34px',
              borderRadius: '9999px',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.surface.textPrimary,
              hover: { backgroundColor: theme.surface.hoverRow },
            }}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size="sm" />
          </Button.Base>
        </Box>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: '58px',
                right: '20px',
                zIndex: 30,
              }}
            >
              <Box
                styleSheet={{
                  minWidth: '190px',
                  backgroundColor: theme.surface.menuDropdownBg,
                  border: `1px solid ${theme.surface.border}`,
                  borderRadius: '12px',
                  paddingVertical: '6px',
                  boxShadow: theme.surface.shadow,
                  overflow: 'hidden',
                }}
              >
                <Link
                  href="/"
                  colorVariantEnabled={false}
                  onClick={() => setMenuOpen(false)}
                  styleSheet={{
                    paddingVertical: '11px',
                    paddingHorizontal: '16px',
                    color: theme.surface.textPrimary,
                    fontSize: '14px',
                    fontWeight: '700',
                    hover: { backgroundColor: theme.surface.hoverRow },
                  }}
                >
                  Perfil
                </Link>
                <Link
                  href="/sobre"
                  colorVariantEnabled={false}
                  onClick={() => setMenuOpen(false)}
                  styleSheet={{
                    paddingVertical: '11px',
                    paddingHorizontal: '16px',
                    color: theme.surface.textPrimary,
                    fontSize: '14px',
                    fontWeight: '700',
                    hover: { backgroundColor: theme.surface.hoverRow },
                  }}
                >
                  Sobre mim
                </Link>
                <Box
                  styleSheet={{
                    height: '1px',
                    backgroundColor: theme.surface.border,
                    marginVertical: '4px',
                  }}
                />
                <Link
                  href={profile.socials.github}
                  colorVariantEnabled={false}
                  onClick={() => setMenuOpen(false)}
                  styleSheet={{
                    paddingVertical: '10px',
                    paddingHorizontal: '16px',
                    color: theme.surface.textSecondary,
                    fontSize: '14px',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '10px',
                    hover: { backgroundColor: theme.surface.hoverRow, color: theme.surface.textPrimary },
                  }}
                >
                  <Icon name="github" size="sm" />
                  GitHub
                </Link>
                <Link
                  href={profile.socials.linkedin}
                  colorVariantEnabled={false}
                  onClick={() => setMenuOpen(false)}
                  styleSheet={{
                    paddingVertical: '10px',
                    paddingHorizontal: '16px',
                    color: theme.surface.textSecondary,
                    fontSize: '14px',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '10px',
                    hover: { backgroundColor: theme.surface.hoverRow, color: theme.surface.textPrimary },
                  }}
                >
                  <Icon name="linkedin" size="sm" />
                  LinkedIn
                </Link>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
      </div>
    </Box>
  );
}
