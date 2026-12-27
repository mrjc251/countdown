import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function About() {
  usePageMeta({
    title: 'About Clockly - Free Online Clock, Alarm and Countdown',
    description:
      'Clockly provides free online clock, alarm and countdown tools that run in your browser. No account, no sign-up and no downloads.',
    path: '/about',
  });

  return (
    <section className="container prose page">
      <h1 className="eyebrow-title">About Clockly</h1>
      <p className="page-lead">
        Clockly provides free online clock, alarm and countdown tools. The website runs
        fully in your browser.
      </p>

      <p>
        The site has one job: help you see the time, set an alarm and count down time.
        Every tool opens directly, without an account, a sign-up form or a download.
      </p>

      <h2>What you can do</h2>
      <ul>
        <li>
          <Link to="/">See the current time</Link> in a large digital format with the date
          and your local time zone.
        </li>
        <li>
          <Link to="/alarm">Set an alarm</Link> with a label, a sound, snooze and optional
          daily repeat.
        </li>
        <li>
          <Link to="/countdown">Start a countdown</Link> with hours, minutes and seconds,
          quick-start presets and a finish chime.
        </li>
      </ul>

      <h2>How it is built</h2>
      <p>
        Clockly is a light web app built with React. It has no backend server and no
        database. Your theme choice, time format and alarms are saved in the local
        storage of your own browser. Alarm sounds are generated in the browser with the
        Web Audio API. Nothing you enter is sent to us.
      </p>

      <h2>Costs and advertising</h2>
      <p>
        Clockly is free to use. The site may show advertisements in a separate area
        below the tools, which are clearly marked and kept away from the main controls.
        See the <Link to="/privacy">Privacy Policy</Link> for details on cookies and
        advertising partners.
      </p>
    </section>
  );
}
