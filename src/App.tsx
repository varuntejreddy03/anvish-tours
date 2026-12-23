import { useEffect } from 'react';
import { startMotion } from './motion';
import { Footer, Header, MobileBar } from './components/Layout';
import Home from './pages/Home';
import Packages from './pages/Packages';
import { About, Contact, Credits, International, NotFound } from './pages/Others';

const routes = { '/': Home, '/packages/': Packages, '/international/': International, '/about/': About, '/contact/': Contact, '/credits/': Credits };

export default function App({ path }: { path: string }) {
  const key = path.replace(/\/?$/, '/') as keyof typeof routes;
  const Page = routes[key] ?? NotFound;
  useEffect(startMotion, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={key} />
      <main id="main"><Page /></main>
      <Footer />
      <MobileBar />
    </>
  );
}
