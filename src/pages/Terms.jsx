import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Terms() {
  usePageMeta({
    title: 'Terms of Service | Clockly',
    description:
      'The terms for using Clockly, a free online clock, alarm and countdown website, including browser compatibility and alarm reliability notes.',
    path: '/terms',
  });

  return (
    <section className="container prose page">
      <h1 className="eyebrow-title">Terms of Service</h1>
      <p className="muted small-text">Last updated: 22 December 2026</p>

      <p>
        By using Clockly, you agree to these terms. If you do not agree, please do not use
        the website. Clockly is a free website that provides an online clock, an alarm
        and a countdown timer.
      </p>

      <h2>Use of the website</h2>
      <p>
        You may use Clockly for personal or work purposes at no cost. You must not misuse
        the site, try to break it, overload it, copy it in full, or use automated tools to
        interfere with its normal operation.
      </p>

      <h2>Browser compatibility</h2>
      <p>
        Clockly works in current versions of modern browsers on desktop and mobile
        devices. Some features, such as full-screen mode, browser notifications and sound
        playback, depend on your browser and your permission settings. Older browsers may
        not support every feature. If a feature is not available, the rest of the site
        still works.
      </p>

      <h2>Alarm reliability</h2>
      <p>
        The alarm and countdown run inside your browser. They work only while the page
        stays open. They cannot run after you close the browser, when the device is shut
        down, or when the operating system suspends the browser or the device. Sound
        playback also needs your browser to allow audio, which usually requires an
        interaction with the page. Do not rely on Clockly as your only alarm for critical
        appointments, travel or other important events. Always keep a second alarm.
      </p>

      <h2>Accuracy of the time</h2>
      <p>
        Clockly gets the time from public internet time services and shows it in your
        local time zone. If those services are unavailable, the page says so and falls
        back to your device&apos;s system clock. The accuracy of the shown time therefore
        depends on those services and on your internet connection. It is not a substitute
        for an official time source.
      </p>

      <h2>Advertising and third-party content</h2>
      <p>
        The site may show advertisements from third-party networks. We are not responsible
        for the content of those ads or for any website they link to. See the{' '}
        <Link to="/privacy">Privacy Policy</Link> for information on cookies.
      </p>

      <h2>No warranty</h2>
      <p>
        The website is provided “as is” and “as available”. We do not promise that the
        site will always be available, free of errors or fit for a particular purpose. To
        the extent permitted by law, we are not liable for any loss or damage that comes
        from using the website, including a missed alarm.
      </p>

      <h2>Changes to the website and these terms</h2>
      <p>
        We may change, pause or stop any part of the website at any time. We may also
        update these terms. The date at the top shows the latest version.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Use the{' '}
        <Link to="/contact">Contact page</Link>.
      </p>
    </section>
  );
}
