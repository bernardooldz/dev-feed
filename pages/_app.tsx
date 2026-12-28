import { AppProps } from 'next/app';
import Head from 'next/head';
import { MotionConfig } from 'framer-motion';
import { profile } from '@src/data/profile';
import GlobalStyle from '@src/theme/GlobalStyle';
import ThemeProvider from '@src/theme/ThemeProvider';

const pageTitle = `${profile.name} | ${profile.role}`;

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={profile.shortBio} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#005CA9" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="dev-feed" />
        <meta property="og:url" content="https://dev-feed-bernardoldz.vercel.app" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={profile.shortBio} />
        <meta property="og:image" content={profile.avatarUrl} />

        {/* Twitter / X Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={profile.shortBio} />
        <meta name="twitter:image" content={profile.avatarUrl} />

        {/* Favicons */}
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
