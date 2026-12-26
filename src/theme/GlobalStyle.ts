import { createGlobalStyle } from 'styled-components';
import { Theme } from './theme';

const GlobalStyle = createGlobalStyle<{ theme: Theme }>`
  html {
    display: flex;
    min-height: 100%;
    flex-direction: column;
    scroll-behavior: smooth;
  }
  body {
    display: flex;
    flex: 1;
    flex-direction: column;
    background-color: ${({ theme }) => theme.surface.page};
    color: ${({ theme }) => theme.surface.textPrimary};
    font-family: ${({ theme }) => theme.typography.fontFamily};
    transition: background-color 0.2s ease, color 0.2s ease;
  }
  #__next {
    width: 100%;
    overflow-x: hidden;
    display: flex;
    flex: 1;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-content: flex-start;
    flex-shrink: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
`;

export default GlobalStyle;
