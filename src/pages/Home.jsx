import { Link } from 'react-router-dom';
import DigitalClock from '../components/DigitalClock';
import AdBanner from '../components/AdBanner';
import { AD_SLOTS } from '../config/ads';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE_DESCRIPTION, SITE_TITLE } from '../config/site';

export default function Home() {
  usePageMeta({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/' });

  return (
    <>
      <DigitalClock />

      <section className="container quick-links" aria-label="Time tools">
        <Link to="/alarm" className="quick-card">
          <span className="quick-icon" aria-hidden="true">⏰</span>
          <span className="quick-text">
            <strong>Set an alarm</strong>
            <span className="muted">Choose a time, pick a sound and let it ring in this browser.</span>
          </span>
        </Link>
        <Link to="/countdown" className="quick-card">
          <span className="quick-icon" aria-hidden="true">⏳</span>
          <span className="quick-text">
            <strong>Start a countdown</strong>
            <span className="muted">Enter hours, minutes and seconds, then press Start.</span>
          </span>
        </Link>
      </section>

      <div className="container">
        <AdBanner slot={AD_SLOTS.main} />
      </div>

      <section className="container prose home-info" aria-labelledby="how-clock-works">
        <h2 id="how-clock-works">How the online clock works</h2>
        <p>
          Clockly shows the real current time. When the page opens, it asks public
          internet time services for the exact time and keeps a small correction against
          your device clock. The clock then refreshes at every whole second from that
          corrected time. It does not add up timer ticks, so it does not drift when a tab
          is hidden or the device wakes from sleep, and a wrong device clock does not
          change the time shown. If no time service answers, the page tells you and uses
          your device clock instead.
        </p>
        <p>
          The time zone is detected automatically from your browser settings, so the
          internet time is shown in your local time. You can
          switch between the 12-hour format with AM and PM and the 24-hour format at any
          time. The clock also shows the full date and weekday, which helps when you
          check the date as well as the time.
        </p>
        <p>
          Use the full-screen button to turn the clock into a large display for a desk,
          classroom or meeting room. The light and dark theme switch changes the colours
          of the whole page and saves your choice for your next visit.
        </p>

        <h2>Two more time tools</h2>
        <p>
          The <Link to="/alarm">online alarm clock</Link> rings with a sound made in your
          browser, so you do not need to download audio files. The{' '}
          <Link to="/countdown">countdown timer</Link> counts down to zero with a clear
          alert and a chime. Both tools are free and need no account or sign-up.
        </p>
      </section>
    </>
  );
}
