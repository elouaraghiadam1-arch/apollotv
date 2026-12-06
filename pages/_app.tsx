import type { AppProps } from 'next/app';
import '../styles/reference.css';
import '../styles/globals.css';
import '../styles/performance-overrides.css';

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
