import { Link } from 'react-router-dom';
import CountdownTimer from '../components/CountdownTimer';
import AdBanner from '../components/AdBanner';
import { AD_SLOTS } from '../config/ads';
import { usePageMeta } from '../hooks/usePageMeta';

export default function CountdownPage() {
  usePageMeta({
    title: 'Countdown Timer - Free Online Timer with Sound | Clockly',
    description:
      'Use a free online countdown timer. Enter hours, minutes and seconds or start 1, 5, 10, 15, 30 or 60 minutes. Pause, resume or reset at any time.',
    path: '/countdown',
  });

  return (
    <>
      <section className="container page-intro">
        <h1 className="eyebrow-title">Countdown Timer</h1>
        <p className="page-lead">
          Enter hours, minutes and seconds, then press Start. Pick a quick-start time of
          1, 5, 10, 15, 30 or 60 minutes when you need a fast timer.
        </p>
      </section>

      <div className="container">
        <CountdownTimer />
      </div>

      <div className="container">
        <AdBanner slot={AD_SLOTS.tool} />
      </div>

      <section className="container prose" aria-labelledby="how-countdown-works">
        <h2 id="how-countdown-works">How the countdown timer works</h2>
        <p>
          When you press Start, Clockly saves the exact end time from the real internet
          time. The big display shows the time left, worked out from that end time on every
          update. For this reason, the timer stays accurate in background tabs and after
          the device wakes from sleep. It does not lose seconds when the browser slows
          down its timers.
        </p>
        <p>
          The Pause button freezes the time that is left. Resume continues from the same
          point and sets a new end time. Reset clears the countdown and returns to the
          input fields. While the timer runs or is paused, the input fields are locked so
          the value cannot change by mistake.
        </p>
        <p>
          When the countdown reaches zero, the display changes colour, a status message
          appears and a chime repeats until you press “Stop sound”. The chime is made with
          the Web Audio API, so you do not need to download sound files. Click or tap
          anywhere on the page once so your browser allows sound.
        </p>
        <p>
          The timer accepts 0 to 99 hours, 0 to 59 minutes and 0 to 59 seconds. Values
          above these limits are corrected automatically. A countdown of zero is not
          valid, and the page tells you when the input is empty.
        </p>
        <p>
          Want to ring at a fixed time of day? Use the{' '}
          <Link to="/alarm">online alarm clock</Link>.
        </p>
      </section>
    </>
  );
}
