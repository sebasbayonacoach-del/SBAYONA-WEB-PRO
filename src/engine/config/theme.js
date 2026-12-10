// BAYONA VII · identidad monocromática compartida por UI, motion y escenas.
// Tokens semánticos: el nombre describe la función, no el color histórico.
// Los alias orange/gold siguen disponibles para componentes antiguos; todos
// resuelven a neutros hasta que esos consumidores migren a los nombres nuevos.

export const theme = {
  color: {
    background: '#050505',
    surface: '#0c0c0c',
    surfaceRaised: '#151515',
    text: '#ffffff',
    textMuted: '#bebebe',
    border: '#555555',
    accent: '#ffffff',
    accentSubtle: '#eeeeee',
    focus: '#ffffff',
    // Aliases de compatibilidad; no reintroducir la paleta naranja.
    orange: '#ffffff',
    orangeFire: '#eeeeee',
    orangeDeep: '#bcbcbc',
    gold: '#ffffff',
    goldBright: '#f0f0f0',
    mediterranean: '#111111',
    deepBlue: '#0b0b0b',
    black: '#050505',
    black2: '#0c0c0c',
    black3: '#151515',
    white: '#ffffff',
    muted: '#bebebe',
  },
  radius: 0,
  font: {
    heading: '"Montserrat", Arial, sans-serif',
    body: '"Inter", "Montserrat", Arial, sans-serif',
    mono: '"DM Mono", monospace',
  },
  fontWeight: {
    heading: 900,
    bodyLight: 300,
    body: 400,
  },
}
