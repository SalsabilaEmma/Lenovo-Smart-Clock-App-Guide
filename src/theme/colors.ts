export const DARK_COLORS = {
  background:          '#141210',
  backgroundSecondary: '#1E1B17',
  card:                '#211D19',
  cardBorder:           '#3A342C',
  text:                '#F5EFE4',
  textSecondary:        '#C7BDAF',
  textMuted:            '#8F8577',
  accent:               '#CAB5A2',
  accentLight:          '#E4D3C0',
  accentDark:           '#F0DFC9',
  success:              '#4FAE7A',
  warning:              '#E0A04A',
  error:                '#E2645A',
  // Text on tinted callouts / accent fills / always-light surfaces (contrast-checked, WCAG AA).
  successStrong:        '#4FAE7A',
  warningStrong:        '#E0A04A',
  errorStrong:          '#EE7A70',
  calloutSuccessText:   '#DDEFE4',
  calloutWarningText:   '#F6E3C4',
  onAccent:             '#141210',
  // Manual diagrams are drawn for a light surface, so the panel stays light in dark mode.
  diagramBg:            '#FFFFFF',
  onLightMuted:         '#6C6259',
} as const;

export const LIGHT_COLORS = {
  background:          '#F7F2EA',
  backgroundSecondary: '#F1E8DE',
  card:                '#FFFFFF',
  cardBorder:           '#E3D6C8',
  text:                '#1F1E1C',
  textSecondary:        '#4E4A45',
  textMuted:            '#6C6259',
  accent:               '#2B2A29',
  accentLight:          '#55504B',
  accentDark:           '#141312',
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
  onLightMuted:         '#6C6259',
} as const;

export type ThemeColors = {
  readonly [K in keyof typeof DARK_COLORS]: string;
};

export default DARK_COLORS;
