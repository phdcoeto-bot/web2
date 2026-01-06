export enum Language {
  ES = 'ES',
  JP = 'JP',
  KR = 'KR'
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: PricingFeature[];
  isRecommended?: boolean;
  buttonText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Content {
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    trust: string;
  };
  features: {
    title: string;
    items: {
      icon: 'support' | 'security' | 'esim';
      title: string;
      description: string;
    }[];
  };
  howItWorks: {
    title: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  pricing: {
    title: string;
    plans: Plan[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  footer: {
    copyright: string;
    disclaimer: string;
  };
}