import { CONTACT_EMAIL } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Contact() {
  usePageMeta({
    title: 'Contact Clockly',
    description:
      'Contact the Clockly team with questions, feedback or reports about the free online clock, alarm and countdown tools.',
    path: '/contact',
  });

  return (
    <section className="container prose page">
      <h1 className="eyebrow-title">Contact</h1>
      <p className="page-lead">
        Do you have a question, a comment or a problem with one of the tools? Send an
        email. We read every message.
      </p>

      {/* Replace this placeholder address in src/config/site.js before you publish. */}
      <p className="contact-card">
        <span className="field-label">Email</span>
        <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </p>

      <h2>What to include</h2>
      <ul>
        <li>The name of the browser and the device you use.</li>
        <li>The page you were on, for example the alarm page or the countdown page.</li>
        <li>A short description of what happened and what you expected.</li>
      </ul>

      <p>
        Please do not send passwords or other private data. Clockly has no user accounts,
        so we cannot look up any saved alarms. Alarms are stored only in your own browser.
      </p>
    </section>
  );
}
