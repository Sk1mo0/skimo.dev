import {
  Hero,
  About,
  Contact,
  Nightly,
  Portfolio,
} from '../../components/index';

interface HomeProps {
  params: {
    locale: string;
  };
}

export default async function Home({
  params: { locale },
}: HomeProps): Promise<JSX.Element> {
  return (
    <main>
      <Hero params={{ locale }} />
      <Portfolio />

      <About params={{ locale }} />
      <Nightly params={{ locale }} />
      <Contact />
    </main>
  );
}
