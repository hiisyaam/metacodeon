import { createRoot } from 'react-dom/client';

import { App } from './App';
import { bootTheme, listenSystem } from './lib/theme';
import './styles/app.css';

bootTheme();
listenSystem();

// No StrictMode at the root: chart instances are effect-guarded to mount once.
createRoot(document.getElementById('root')!).render(<App />);
