
export enum InfographicStyle {
  MODERN = 'Modern',
  CORPORATE = 'Corporate',
  PLAYFUL = 'Playful',
  TECH = 'Tech',
  MINIMAL = 'Minimal',
  VINTAGE = 'Vintage',
  ILLUSTRATIVE = 'Illustrative'
}

export enum InfographicCategory {
  GENERAL = 'General',
  DATA_STATS = 'Data & Statistics',
  PROCESS_HOW_TO = 'Process & How-To',
  COMPARISON = 'Comparison',
  TIMELINE = 'Timeline'
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
export type ImageSize = '1K' | '2K' | '4K';

export interface InfographicImage {
  base64: string;
  prompt: string;
  style: InfographicStyle;
}

// Theme definition for brand styling system
export interface Theme {
  name: InfographicStyle;
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  text: string;
  font: string;
}

// Data structure for charts, stat grids, and timelines
export interface ChartDataPoint {
  label: string;
  value: number | string;
}

// Available layout sections for the infographic generator
export enum SectionType {
  HEADER = 'HEADER',
  STAT_GRID = 'STAT_GRID',
  CHART = 'CHART',
  TEXT_BLOCK = 'TEXT_BLOCK',
  TIMELINE = 'TIMELINE',
  FOOTER = 'FOOTER'
}

// Configuration for an individual infographic section block
export interface InfographicSection {
  type: SectionType;
  title?: string;
  subtitle?: string;
  content?: string;
  icon?: string;
  chartType?: 'BAR' | 'LINE' | 'PIE' | 'AREA';
  data?: ChartDataPoint[];
}
