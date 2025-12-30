export interface ProductAnalysis {
  brandName: {
    chinese: string;
    english: string;
  };
  productType: string;
  specs: string;
  sellingPoints: string[];
  colors: {
    main: string[];
    auxiliary: string[];
  };
  designStyle: string;
  targetAudience: string;
  brandTone: string;
  packagingHighlights: string;
}

export interface StyleOption {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface TypographyOption {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export enum AppStep {
  UPLOAD = 0,
  ANALYZING = 1,
  REVIEW_ANALYSIS = 2,
  SELECT_STYLE = 3,
  GENERATING = 4,
  RESULT = 5
}