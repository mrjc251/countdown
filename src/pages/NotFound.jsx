import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({
    title: 'Page not found | Clockly',
    description: 'This page does not exist. Go to the Clockly online clock, alarm or countdown timer.',
    path: '/',
  });

  return (
    <section className="container prose page">
      <h1 className="eyebrow-title">Page not found</h1>
      <p className="page-lead">
        The page you asked for does not exist. Try one of the tools instead:
      </p>
      <ul>
        <li>
          <Link to="/">Online clock</Link>
        </li>
        <li>
          <Link to="/alarm">Online alarm clock</Link>
        </li>
        <li>
          <Link to="/countdown">Countdown timer</Link>
        </li>
      </ul>
    </section>
  );
}
