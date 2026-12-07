import { ThemeColors, LIGHT_COLORS, withAlpha } from '../theme/colors';

// Shared WebView theming for bundled html (manual chapters, privacy policy).
// Moved unchanged from UserManualDetailScreen (Task E2).

// withAlpha (from theme/colors) builds the tinted "-dim" / "-glow" fills the chapters use.

const DIM_ALPHA = 0.14;
const GLOW_ALPHA = 0.1;

// Every CSS custom property the man_*.html chapters reference, mapped to theme
// tokens. --accent-light is used as TEXT (takeaways header) so it maps to
// accentDark, the strongest accent against the surface in both themes.
// --purple only styles .purple-note, which the manual chapters do not use.
function themeVars(c: ThemeColors): string {
  return `
  --body-bg: ${c.background};
  --bg: ${c.background};
  --surface: ${c.card};
  --surface-2: ${c.backgroundSecondary};
  --border: ${c.cardBorder};
  --text: ${c.text};
  --text-dim: ${c.textSecondary};
  --accent: ${c.accent};
  --accent-light: ${c.accentDark};
  --accent-strong: ${c.accentLight};
  --accent-dim: ${withAlpha(c.accent, DIM_ALPHA)};
  --accent-glow: ${withAlpha(c.accent, GLOW_ALPHA)};
  --green: ${c.success};
  --green-dim: ${withAlpha(c.success, DIM_ALPHA)};
  --orange: ${c.warning};
  --orange-dim: ${withAlpha(c.warning, DIM_ALPHA)};
  --red: ${c.error};
  --red-dim: ${withAlpha(c.error, DIM_ALPHA)};
  --purple: ${c.accent};
  --purple-dim: ${withAlpha(c.accent, DIM_ALPHA)};
  --on-accent: ${c.onAccent};`;
}

// Injected right before </head>, i.e. after the chapter's own <style>, so equal
// selectors lose to it. The chapter ships its own theme switch: an early script
// sets <html data-theme="dark"> from localStorage, and [data-theme="dark"] then
// redefines the variables. The app owns the theme, so:
//   1. variables are set on "html:root, html[data-theme]" (specificity 0,1,1),
//      which beats both ":root" and "[data-theme=dark]" (0,1,0);
//   2. the script below removes data-theme and the stored key, so the page's
//      own dark block can never apply;
//   3. .theme-toggle is hidden, so toggleTheme() cannot be triggered.
// Diagrams: the SVGs mix hard-coded teal with var(--text) / var(--surface) etc.,
// so .diagram re-scopes every variable to LIGHT_COLORS (custom properties
// inherit into the SVG) and sits on diagramBg in both themes.
export function buildThemeStyleTag(colors: ThemeColors): string {
  return `<style>
html:root, html[data-theme] {${themeVars(colors)}
}
html, body { background: ${colors.background} !important; }
body { padding: 0 !important; display: block !important; }
.phone { max-width: none !important; width: 100% !important; border-radius: 0 !important; box-shadow: none !important; }
.theme-toggle { display: none !important; }
.hero { background: linear-gradient(135deg, ${colors.accent} 0%, ${colors.accentLight} 100%) !important; }
.hero h1, .hero .sub { color: var(--on-accent) !important; }
.steps li::before { color: var(--on-accent); }
.btn-primary { color: var(--on-accent); }
.diagram {${themeVars(LIGHT_COLORS)}
  background: ${colors.diagramBg} !important;
}
</style>
<script>
try { document.documentElement.removeAttribute('data-theme'); localStorage.removeItem('lenovo_smart_clock-theme'); } catch (e) {}
</script>
</head>`;
}
