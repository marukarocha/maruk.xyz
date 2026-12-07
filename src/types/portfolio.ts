export type ProjectGalleryImage = {
  src: string;
  caption?: string;
  alt?: string;
  kind?: 'screen' | 'page';
  note?: string;
  previewAspect?: string;
};

export type ProjectAlternative = {
  title: string;
  description: string;
};

export type BrandPaletteColor = {
  name: string;
  hex: string;
};

export type ProjectBranding = {
  logoWordmark: string;
  logoSymbol: string;
  description: string;
  palette: BrandPaletteColor[];
};

export type ProjectCase = {
  id: string;
  name: string;
  category: string;
  role: string;
  period?: string;
  credits?: string;
  summary: string;
  problem?: string;
  constraints?: string[];
  steps?: string[];
  alternatives?: ProjectAlternative[];
  result?: string;
  learnings?: string[];
  contentGaps?: string[];
  branding?: ProjectBranding;
  tech: string[];
  gallery: ProjectGalleryImage[];
  url?: string;
  urlLabel?: string;
};
