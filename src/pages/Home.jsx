import content from "../content.json";
import { Cards, Faq, Section } from "../ui.jsx";

export default function Home({ main }) {
  const { hero, notice, highlights, steps, faq, contact } = content;
  return (
    <>
      {notice && <div className="notice">{notice}</div>}
      <section className="hero">
        <div className="wrap">
          <span className="pill">{content.tagline}</span>
          <h1>{hero.title}</h1>
          <p>{hero.text}</p>
          <div className="actions">
            <a className="button light" href={`#/${main ? main[0] : "contact"}`}>{hero.cta}</a>
            <a className="button ghost" href="#/services">See what we offer</a>
          </div>
        </div>
      </section>
      <Section title="Why choose us"><Cards items={highlights} /></Section>
      <Section title="How it works" tint>
        <ol className="steps">
          {steps.map((s, i) => <li key={i}><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </Section>
      <Section title="Common questions"><Faq items={faq} /></Section>
      <section className="cta">
        <div className="wrap">
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
          <a className="button light" href={`#/${main ? main[0] : "contact"}`}>{hero.cta}</a>
        </div>
      </section>
    </>
  );
}
