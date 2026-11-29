import { wireAudioUnlockOnce } from './services/AudioUnlocker';
import { initializeRouter } from './pages/router';

// Niente zoom col pinch in Safari (iOS e trackpad del Mac), che ignora user-scalable=no del viewport: touch-action:
// manipulation, in main.css, toglie solo il doppio tocco. Negli altri browser basta il viewport, salvo che chi gioca
// forzi lo zoom dalle impostazioni di accessibilità.
for (const evento of ["gesturestart", "gesturechange"]) document.addEventListener(evento, (e) => e.preventDefault());

wireAudioUnlockOnce();
initializeRouter();
