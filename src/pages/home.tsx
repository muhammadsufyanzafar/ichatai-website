import { Layout } from '@/components/layout';
import { Hero } from '@/components/sections/hero';
import { Models } from '@/components/sections/models';
import { Features } from '@/components/sections/features';
import { Journey } from '@/components/sections/journey';
import { FAQ } from '@/components/sections/faq';
import { Download } from '@/components/sections/download';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Models />
      <Features />
      <Journey />
      <FAQ />
      <Download />
    </Layout>
  );
}
