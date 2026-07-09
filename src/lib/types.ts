// ============================================================
// Shared types for the Fictional Resume Generator
// ============================================================

// --- Generated Resume Structure ---

export interface WorkExperience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  bullets: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
  gpa?: string;
}

export interface ATSScoreBreakdown {
  keywordCoverage: number;
  skillsMatch: number;
  technologyMatch: number;
  actionVerbs: number;
  responsibilitiesMatch: number;
  industryTerminology: number;
  resumeStructure: number;
  sectionCompleteness: number;
  experienceRelevance: number;
  overallCompatibility: number;
}

export interface KeywordAnalysis {
  matchedKeywords: string[];
  totalJDKeywords: number;
  coveragePercent: number;
}

export interface ATSScore {
  overall: number;
  breakdown: ATSScoreBreakdown;
  keywordAnalysis: KeywordAnalysis;
  suggestions: string[];
}

export interface GeneratedResume {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn?: string;
  professionalSummary: string;
  experience: WorkExperience[];
  projects: Project[];
  skills: {
    technical: string[];
    soft: string[];
  };
  certifications: Certification[];
  achievements: string[];
  education: Education[];
  atsScore: ATSScore;
}

// --- API Types ---

export interface GenerateRequest {
  resume: string;
  jobDescription: string;
  targetLength: "1" | "2";
}

export interface GenerateResponse {
  success: boolean;
  data?: GeneratedResume;
  error?: string;
}
