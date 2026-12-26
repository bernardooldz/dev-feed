import Head from 'next/head';
import Box from '@src/components/Box/Box';
import Link from '@src/components/Link/Link';
import Text from '@src/components/Text/Text';
import { profile } from '@src/data/profile';
import Footer from '@src/screens/HomeScreen/patterns/Footer/Footer';
import Menu from '@src/screens/HomeScreen/patterns/Menu/Menu';
import { useTheme } from '@src/theme/ThemeProvider';

export default function AboutScreen() {
  const theme = useTheme();

  return (
    <>
      <Head>
        <title>{`Sobre | ${profile.name}`}</title>
      </Head>
      <Box
        tag="main"
        styleSheet={{
          backgroundColor: theme.surface.page,
          flex: 1,
          alignItems: 'center',
          paddingTop: { xs: '0px', sm: '16px' },
          paddingBottom: { xs: '0px', sm: '24px' },
          transition: 'background-color 0.2s ease',
        }}
      >
        <Box
          styleSheet={{
            width: '100%',
            maxWidth: '600px',
            minHeight: { xs: '100vh', sm: 'calc(100vh - 40px)' },
            border: { xs: 'none', sm: `1px solid ${theme.surface.border}` },
            borderRadius: { xs: '0px', sm: '16px' },
            overflow: 'clip',
            backgroundColor: theme.surface.page,
          }}
        >
          <Menu title="Sobre" subtitle={`@${profile.username}`} showBack />

          <Box
            styleSheet={{
              paddingVertical: '20px',
              paddingHorizontal: '16px',
              borderBottom: `1px solid ${theme.surface.border}`,
              gap: '12px',
            }}
          >
            <Text
              tag="h1"
              styleSheet={{
                color: theme.surface.textPrimary,
                fontSize: '20px',
                fontWeight: '800',
              }}
            >
              {profile.name}
            </Text>
            <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
              {profile.role} · {profile.location}
            </Text>

            <Box styleSheet={{ gap: '12px', marginTop: '4px' }}>
              {profile.aboutParagraphs.map((paragraph, index) => (
                <Text
                  key={index}
                  styleSheet={{
                    color: theme.surface.textPrimary,
                    fontSize: '15px',
                    lineHeight: '1.5',
                  }}
                >
                  {paragraph}
                </Text>
              ))}
            </Box>
          </Box>

          <Box
            styleSheet={{
              paddingVertical: '16px',
              paddingHorizontal: '16px',
              borderBottom: `1px solid ${theme.surface.border}`,
              gap: '12px',
            }}
          >
            <Text
              tag="h2"
              styleSheet={{
                color: theme.surface.textPrimary,
                fontSize: '17px',
                fontWeight: '700',
              }}
            >
              Tecnologias
            </Text>

            {profile.techGroups.map((group) => (
              <Box key={group.category} styleSheet={{ gap: '2px' }}>
                <Text
                  styleSheet={{
                    color: theme.surface.textPrimary,
                    fontSize: '14px',
                    fontWeight: '700',
                  }}
                >
                  {group.category}
                </Text>
                <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                  {group.items.join(' · ')}
                </Text>
              </Box>
            ))}
          </Box>

          <Box styleSheet={{ paddingVertical: '16px', paddingHorizontal: '16px' }}>
            <Link
              href="/"
              colorVariantEnabled={false}
              styleSheet={{
                color: theme.surface.accent,
                fontSize: '14px',
                fontWeight: '600',
                hover: { textDecoration: 'underline' },
              }}
            >
              ← Voltar para o perfil
            </Link>
          </Box>

          <Footer />
        </Box>
      </Box>
    </>
  );
}
