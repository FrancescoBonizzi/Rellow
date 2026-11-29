import { wireAudioUnlockOnce } from './services/AudioUnlocker';
import { initializeRouter } from './pages/router';

// Niente zoom col pinch: Safari su iOS ignora user-scalable=no del viewport, e touch-action: manipulation (in
// main.css, contro il doppio tocco) lascia passare il pinch. Gli eventi gesture esistono solo in Safari, che
// li manda anche dal trackpad del Mac: lo zoom si toglie anche lì. Negli altri browser basta il viewport.
for (const evento of ["gesturestart", "gesturechange"]) document.addEventListener(evento, (e) => e.preventDefault());

wireAudioUnlockOnce();
initializeRouter();
