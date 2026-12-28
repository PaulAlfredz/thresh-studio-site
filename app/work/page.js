import Intro from '../../components/Intro';
import WorkGrid from '../../components/WorkGrid';
import Footer from '../../components/Footer';
import { projects, services } from '../../content/projects';

export const metadata = { title: 'Work' };

export default function Work() {
  return (
    <>
      <Intro title="Work" lead="Brands, websites, apps and films, made for companies that want it all to work together." />
      <section className="wrap section"><WorkGrid projects={projects} filters={services} /></section>
      <Footer />
    </>
  );
}
