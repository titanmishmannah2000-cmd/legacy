import { Link } from '../../shared/DivLink.jsx';
import { Page } from '../components/Motion.jsx';

export default function NotFound() {
  return (
    <Page>
      <section className="wrap section done">
        <span className="display display--xl red">404</span>
        <h1 className="display display--md">Out of bounds</h1>
        <p className="done__text">We couldn't find that page.</p>
        <Link to="/collections" className="btn btn--red btn--lg">Back to the catalogue</Link>
      </section>
    </Page>
  );
}
