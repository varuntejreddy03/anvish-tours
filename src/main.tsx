import { hydrateRoot, createRoot } from 'react-dom/client';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/figtree';
import './styles.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <App path={location.pathname} />;
// Built pages are prerendered (hydrate); the dev server serves an empty shell (render).
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
