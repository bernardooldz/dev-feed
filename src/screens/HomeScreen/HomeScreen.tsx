import Box from '@src/components/Box/Box';
import { GitHubProfileData } from '@src/services/github';
import { useTheme } from '@src/theme/ThemeProvider';
import Background from './patterns/Background/Background';
import Feed from './patterns/Feed/Feed';
import Footer from './patterns/Footer/Footer';
import Menu from './patterns/Menu/Menu';

interface HomeScreenProps {
  githubData?: GitHubProfileData;
}

export default function HomeScreen({ githubData }: HomeScreenProps) {
  const theme = useTheme();
  const repoCount = githubData?.user?.publicRepos;
  const menuSubtitle = repoCount
    ? `${repoCount} repositórios públicos`
    : undefined;

  return (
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
        <Menu subtitle={menuSubtitle} />
        <Background />
        <Feed>
          <Feed.Header githubUser={githubData?.user ?? null} />
          <Feed.Timeline repos={githubData?.repos ?? []} />
        </Feed>
        <Footer />
      </Box>
    </Box>
  );
}
