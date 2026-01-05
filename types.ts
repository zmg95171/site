export type Language = 'en' | 'cn';

export interface BilingualText {
  en: string;
  cn: string;
}

export interface ScenarioItem {
  title: BilingualText;
  logic: BilingualText;
  keywords: BilingualText;
  sentence: BilingualText;
  iconName: string;
}

export interface FeatureItem {
  title: BilingualText;
  description: BilingualText;
  subtext?: BilingualText; // For use cases or detailed points
}

export interface ContentData {
  hero: {
    headline: BilingualText;
    subtext: BilingualText;
    cta: BilingualText;
    scenarios: ScenarioItem[];
  };
  whyNow: {
    headline: BilingualText;
    subtext: BilingualText;
    description: BilingualText;
  };
  philosophy: {
    headline: BilingualText;
    points: FeatureItem[];
    conclusion: BilingualText;
  };
  whatWeDo: {
    headline: BilingualText;
    points: FeatureItem[];
    conclusion: BilingualText;
  };
  features: {
    sectionTitle: BilingualText;
    items: FeatureItem[];
  };
  cta: {
    headline: BilingualText;
    subtext: BilingualText;
    button: BilingualText;
    badges: BilingualText;
  };
}