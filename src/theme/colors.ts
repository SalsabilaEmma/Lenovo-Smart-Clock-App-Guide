// Lenovo Smart Clock palette.
// Anchors were sampled from real pixels of assets-source/512x512.png (icon) and
// src/assets/images/start.jpg (splash); see the Task B report for the sample table.
//   room blue      #305A72  splash top edge
//   screen black   #0D0D0D  icon display glass
//   digit white    #FEFEFE  icon display digits
//   fabric         #728689  icon fabric median
//   fabric thread  #435A5F  icon fabric, most saturated threads (accent hue/sat)
//   icon bg        #9AE1E9  icon background behind the product
// Derived tokens keep the anchor hue/saturation and only move lightness until the
// WCAG contrast targets pass (script-checked, both modes).

// Native splash backgroundColor (app.json splash + expo-splash-screen plugin).
// Sampled: dominant edge cluster of start.jpg. Keep in sync with app.json.
export const NATIVE_SPLASH_BG = '#4E636D';

export const DARK_COLORS = {
  background:          '#151E23',
  backgroundSecondary: '#18262D',
  card:                '#1A2A33',
  cardBorder:           '#254354',
  text:                '#F7F8F8',
  textSecondary:        '#B6C1C3',
  textMuted:            '#889A9C',
  accent:               '#97B1B6',
  accentLight:          '#BDCDD0',
  // Strongest accent against the surface: light in dark mode, dark in light mode.
  accentDark:           '#D7E0E3',
  success:              '#4FAE7A',
  warning:              '#E0A04A',
  // Red LED bar hue (#E45248 sampled); lightness raised to pass 4.5:1 on card.
  error:                '#E76860',
  // Text on tinted callouts / accent fills / always-light surfaces (contrast-checked, WCAG AA).
  successStrong:        '#4FAE7A',
  warningStrong:        '#E0A04A',
  errorStrong:          '#EE7A70',
  calloutSuccessText:   '#DDEFE4',
  calloutWarningText:   '#F6E3C4',
  onAccent:             '#151E23',
  // Manual diagrams are drawn for a light surface, so the panel stays light in dark mode.
  diagramBg:            '#FFFFFF',
  onLightMuted:         '#5B6C6E',
  // Theme-independent tokens (same in both palettes; Task D).
  // shadow: shadowColor for cards. overlay: black base for scrims; the alpha is
  // applied at the use site with withAlpha(). onOverlay: text/icons on a scrim.
  shadow:               '#000000',
  overlay:              '#000000',
  onOverlay:            '#FFFFFF',
  // controlBorder (differs per theme; Task E): only visible edge of an interactive control (unselected pill,
  // disabled stepper button). >= 3:1 on card, background and backgroundSecondary.
  controlBorder:        '#427795',
} as const;

export const LIGHT_COLORS = {
  background:          '#F5FCFD',
  backgroundSecondary: '#EBF9FB',
  card:                '#FFFFFF',
  cardBorder:           '#D5DBDC',
  text:                '#162026',
  textSecondary:        '#394E59',
  textMuted:            '#5D6D70',
  accent:               '#455D62',
  accentLight:          '#4E686E',
  accentDark:           '#324347',
  success:              '#1F7A4D',
  warning:              '#A0570F',
  error:                '#C1352B',
  successStrong:        '#17613C',
  warningStrong:        '#8A4A0C',
  errorStrong:          '#A8281F',
  calloutSuccessText:   '#1B3A1D',
  calloutWarningText:   '#6D3D00',
  onAccent:             '#FFFFFF',
  diagramBg:            '#FFFFFF',
  onLightMuted:         '#5B6C6E',
  shadow:               '#000000',
  overlay:              '#000000',
  onOverlay:            '#FFFFFF',
  controlBorder:        '#809295',
} as const;

export type ThemeColors = {
  readonly [K in keyof typeof DARK_COLORS]: string;
};

/**
 * Appends an alpha channel to a #RRGGBB token and returns #RRGGBBAA (supported by
 * React Native and the Android WebView). The only color util in the app; moved
 * here from UserManualDetailScreen in Task D.
 */
export function withAlpha(hex: string, alpha: number): string {
  const a = Math.round(Math.max(0, Math.min(1, alpha)) * 255).toString(16).padStart(2, '0');
  return `${hex}${a}`;
}

export default DARK_COLORS;
