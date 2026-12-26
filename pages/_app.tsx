import { AppProps } from 'next/app';
import Head from 'next/head';
import { MotionConfig } from 'framer-motion';
import { profile } from '@src/data/profile';
import GlobalStyle from '@src/theme/GlobalStyle';
import ThemeProvider from '@src/theme/ThemeProvider';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>{`${profile.name} | ${profile.role}`}</title>
        <meta name="description" content={profile.shortBio} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg?v=4" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico?v=4" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=4" />
      </Head>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <GlobalStyle />
          <Component {...pageProps} />
        </ThemeProvider>
      </MotionConfig>
    </>
  );
}
