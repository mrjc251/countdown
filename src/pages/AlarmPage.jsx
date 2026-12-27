import AlarmClock from '../components/AlarmClock';
import AdBanner from '../components/AdBanner';
import { AD_SLOTS } from '../config/ads';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link } from 'react-router-dom';

export default function AlarmPage() {
  usePageMeta({
    title: 'Online Alarm Clock - Free Alarm with Snooze and Daily Repeat | Clockly',
    description:
      'Set a free online alarm clock in your browser. Choose the time, pick a sound, add daily alarms, snooze or stop the alarm when it rings.',
    path: '/alarm',
  });

  return (
    <>
      <section className="container page-intro">
        <h1 className="eyebrow-title">Online Alarm Clock</h1>
        <p className="page-lead">
          Set one or more alarms, pick a sound and let your browser wake you up. You can
          enable, disable or delete alarms, and repeat any alarm every day.
        </p>
      </section>

      <div className="container">
        <AlarmClock />
      </div>

      <div className="container">
        <AdBanner slot={AD_SLOTS.tool} />
      </div>

      <section className="container prose" aria-labelledby="how-alarm-works">
        <h2 id="how-alarm-works">How the online alarm clock works</h2>
        <p>
          When you add an alarm, Clockly saves the time, label, sound and repeat setting in
          your browser. While the page is open, the alarm checks the real internet time
          and rings at the selected minute. You can add as many alarms as you need. Use the
          switch next to each alarm to turn it on or off.
        </p>
        <p>
          When an alarm rings, a full-screen alert shows the time and label. Press
          “Snooze 5 minutes” to ring again after five minutes, or press “Stop alarm” to
          end it. Alarms that repeat are scheduled again for the next day. Alarms that do
          not repeat turn off after they ring.
        </p>
        <p>
          The alarm sounds are generated with the Web Audio API in your browser. Use the
          “Test sound” button to hear the selected sound before you set the alarm. Browsers
          play sound only after you interact with the page, so click or tap anywhere on
          Clockly once before the alarm time.
        </p>
        <p>
          Clockly asks for browser notification permission only when you press the
          notification button on this page. Notifications are optional. The alarm still
          rings on the page without them.
        </p>

        <h2>Limits of browser alarms</h2>
        <p>
          A web page can ring only while it stays open. Alarms cannot ring after you close
          the browser, shut down the device, or when the operating system suspends the
          browser to save power. Keep the tab open and the device awake if you depend on
          the alarm. For important wake-up times, use a second alarm on your phone or
          clock.
        </p>
        <p>
          Need to time a task instead? Use the <Link to="/countdown">countdown timer</Link>.
        </p>
      </section>
    </>
  );
}
