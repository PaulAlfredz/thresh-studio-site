import ContactForm from '../../components/ContactForm';
import Footer from '../../components/Footer';
import { site } from '../../content/site';

export const metadata = { title: 'Start a project' };

export default function Contact() {
  return (
    <>
      <section className="wrap intro" style={{ paddingBottom: 80 }}>
        <h1 className="h1 rise">Start a project.</h1>
        <div className="goldline" />
      </section>
      <section className="wrap section contact">
        <ContactForm />
        <aside className="aside">
          <div><p className="l">Rather talk?</p><a href={site.calendly} className="big-link" target="_blank" rel="noreferrer">Book a 30 min call</a></div>
          <div><p className="l">Email</p><a href={`mailto:${site.email}`} style={{ fontSize: 20 }}>{site.email}</a></div>
          <div>
            <p className="l" style={{ marginBottom: 6 }}>What happens next</p>
            <ol className="next-steps">
              {['We reply within one working day.', 'A 30 minute call to understand the project.', 'A written plan and fixed quote within a week.'].map((t, i) => (
                <li key={i}><span className="mono muted" style={{ paddingTop: 3 }}>{i + 1}</span><span>{t}</span></li>
              ))}
            </ol>
          </div>
          <div><p className="l">Studio</p><p style={{ margin: 0, lineHeight: 1.6 }}>Lagos, Nigeria<br />Working worldwide</p></div>
        </aside>
      </section>
      <Footer big={false} />
    </>
  );
}
