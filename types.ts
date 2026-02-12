
export type Language = 'en' | 'kn' | 'hi';

export interface Consents {
  ai: boolean;
  video: boolean;
}

export interface TranslationSet {
  headerTitle: string;
  headerSubtitle: string;
  introText: string;
  aiTitle: string;
  aiProvider: string;
  aiDataLabel: string;
  aiDataValue: string;
  aiPurposeLabel: string;
  aiPurposeValue: string;
  aiSecurityLabel: string;
  aiSecurityValue: string;
  aiToggleLabel: string;
  videoTitle: string;
  videoProvider: string;
  videoDataLabel: string;
  videoDataValue: string;
  videoPurposeLabel: string;
  videoPurposeValue: string;
  videoSecurityLabel: string;
  videoSecurityValue: string;
  videoToggleLabel: string;
  indiaNotice: string;
  consentCountLabel: string;
  servicesLabel: string;
  skipBtn: string;
  continueBtn: string;
  learnMoreLink: string;
  confirmTitle: string;
  confirmText: string;
  confirmBtn: string;
}

export type AppView = 'consent' | 'confirmation' | 'settings' | 'none';
