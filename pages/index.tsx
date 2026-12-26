import { GetStaticProps } from 'next';
import { profile } from '@src/data/profile';
import HomeScreen from '@src/screens/HomeScreen/HomeScreen';
import { fetchGitHubProfileData, GitHubProfileData } from '@src/services/github';

interface HomePageProps {
  githubData: GitHubProfileData;
}

export default function HomePage({ githubData }: HomePageProps) {
  return <HomeScreen githubData={githubData} />;
}

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  const githubData = await fetchGitHubProfileData(profile.username);

  return {
    props: {
      githubData,
    },
    // ISR: revalida os dados do GitHub a cada 1 hora
    revalidate: 3600,
  };
};
