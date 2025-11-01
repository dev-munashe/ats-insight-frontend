export interface AnalysisResult {
  id: number;
  fileName: string;
  jobTitle: string;
  companyName: string;
  overallScore: number;
  keywordAnalysis: KeywordAnalysis;
  formatAnalysis: FormatAnalysis;
  readabilityAnalysis: ReadabilityAnalysis;
  suggestions: string[];
  analyzedAt: string;
}

export interface KeywordAnalysis {
  matchPercentage: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestedKeywords: string[];
  totalJobKeywords: number;
  matchedKeywordsCount: number;
}

export interface FormatAnalysis {
  isAtsCompatible: boolean;
  fileFormat: string;
  formatIssues: string[];
  hasImages: boolean;
  hasTables: boolean;
  hasComplexFormatting: boolean;
  formatScore: number;
}

export interface ReadabilityAnalysis {
  isTextExtractable: boolean;
  wordCount: number;
  detectedSections: string[];
  hasContactInfo: boolean;
  hasExperience: boolean;
  hasEducation: boolean;
  hasSkills: boolean;
  readabilityScore: number;
}

export interface ResumeAnalysisRequest {
  resumeFile: File;
  jobDescription: string;
  jobTitle?: string;
  companyName?: string;
}