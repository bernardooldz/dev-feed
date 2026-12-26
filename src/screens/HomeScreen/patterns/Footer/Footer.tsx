import Box from '@src/components/Box/Box';
import Link from '@src/components/Link/Link';
import Text from '@src/components/Text/Text';
import { profile } from '@src/data/profile';
import { useTheme } from '@src/theme/ThemeProvider';

export default function Footer() {
  const theme = useTheme();
  return (
    <Box
      tag="footer"
      styleSheet={{
        width: '100%',
        paddingHorizontal: '16px',
        paddingVertical: '24px',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '6px',
        marginTop: 'auto',
      }}
    >
      <Box
        styleSheet={{
          flexDirection: 'row',
          gap: '14px',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        <Link
          href="/"
          colorVariantEnabled={false}
          styleSheet={{
            color: theme.surface.textSecondary,
            fontSize: '13px',
            hover: { textDecoration: 'underline' },
          }}
        >
          Perfil
        </Link>
        <Link
          href="/sobre"
          colorVariantEnabled={false}
          styleSheet={{
            color: theme.surface.textSecondary,
            fontSize: '13px',
            hover: { textDecoration: 'underline' },
          }}
        >
          Sobre
        </Link>
        <Link
          href={profile.socials.github}
          colorVariantEnabled={false}
          styleSheet={{
            color: theme.surface.textSecondary,
            fontSize: '13px',
            hover: { textDecoration: 'underline' },
          }}
        >
          GitHub
        </Link>
        <Link
          href={profile.socials.linkedin}
          colorVariantEnabled={false}
          styleSheet={{
            color: theme.surface.textSecondary,
            fontSize: '13px',
            hover: { textDecoration: 'underline' },
          }}
        >
          LinkedIn
        </Link>
      </Box>
      <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '12px' }}>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </Text>
    </Box>
  );
}
