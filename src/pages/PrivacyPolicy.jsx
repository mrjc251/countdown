import { usePageMeta } from '../hooks/usePageMeta';

export default function PrivacyPolicy() {
  usePageMeta({
    title: 'Privacy Policy | Clockly',
    description:
      'Read how Clockly uses browser features, local storage and cookies, including how Google AdSense and advertising partners may use cookies.',
    path: '/privacy',
  });

  return (
    <section className="container prose page">
      <h1 className="eyebrow-title">Privacy Policy</h1>
      <p className="muted small-text">Last updated: 22 December 2026</p>

      <p>
        This policy explains how Clockly handles information when you use the website.
        Clockly is a browser-based tool. It has no user accounts and no backend server
        that stores your personal data.
      </p>

      <h2>Information saved in your browser</h2>
      <p>
        Clockly uses your browser's local storage to save simple settings, so the site
        works the same way when you return. This includes your theme (light or dark),
        your time format (12-hour or 24-hour) and the alarms you create. This data stays
        on your device. It is not sent to Clockly, and we cannot read it. You can delete
        it at any time by clearing the site data for this website in your browser
        settings.
      </p>

      <h2>Browser features used by the tools</h2>
      <ul>
        <li>
          The real time is requested from public internet time services (for example
          utctime.app, analogueclock.com and time.io) to show the current time and to run
          the alarm and the countdown. These requests do not include your saved alarms or
          settings. Your browser sends the usual connection data, such as your IP address,
          as it does for any website request. If no service answers, the page uses your
          device&apos;s system clock.
        </li>
        <li>
          The Web Audio API plays alarm and timer sounds. No audio data leaves your
          device.
        </li>
        <li>
          The Full Screen API shows the clock in full-screen mode when you press the
          button.
        </li>
        <li>
          Browser notifications are used only if you choose to allow them. You can
          change this permission in your browser settings at any time.
        </li>
      </ul>

      <h2>Cookies and advertising</h2>
      <p>
        Clockly itself does not set tracking cookies. Like most websites, the site may
        use third-party advertising services, including Google AdSense, to show ads. These
        third parties may use cookies and similar technologies to show ads based on your
        previous visits to this and other websites.
      </p>
      <p>
        Google uses advertising cookies to serve ads based on your visits to this site
        and other sites on the internet. Google's use of advertising cookies enables it
        and its partners to serve ads to you based on your visit to this site and other
        sites. You can read more in Google's own privacy and terms pages at{' '}
        <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
          policies.google.com/technologies/ads
        </a>
        .
      </p>
      <p>
        Advertisement areas on Clockly are clearly marked and kept apart from the clock,
        alarm and countdown controls. Clockly does not show ads until the owner has
        configured a real AdSense account, and no ads are loaded on this page today if
        that configuration is missing.
      </p>

      <h2>Your privacy and advertising choices</h2>
      <ul>
        <li>
          You can opt out of personalised advertising in Google Ads Settings at{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            adssettings.google.com
          </a>
          .
        </li>
        <li>
          You can manage or block cookies in your browser settings. You can also browse
          in private mode or delete stored site data at any time.
        </li>
        <li>
          For information on how to opt out of third-party vendor cookies for personalised
          advertising, visit{' '}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">
            aboutads.info/choices
          </a>{' '}
          or{' '}
          <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener noreferrer">
            youronlinechoices.eu
          </a>
          .
        </li>
        <li>
          Where required by law, a consent tool may ask for your permission before
          advertising cookies are used. Your choice is then respected.
        </li>
      </ul>

      <h2>Third-party links</h2>
      <p>
        The site may link to other websites. Clockly is not responsible for the privacy
        practices of those websites. Read their policies before you use them.
      </p>

      <h2>Children's privacy</h2>
      <p>
        Clockly is a general-audience tool and is not directed at children. We do not
        knowingly collect personal information from anyone, including children.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy when the website or the law changes. The date at the
        top shows the latest version. Significant changes will be shown on this page.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Use the contact details on the{' '}
        <a href="/contact">Contact page</a>.
      </p>
    </section>
  );
}
