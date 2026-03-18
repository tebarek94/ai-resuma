import { useMutation } from "@tanstack/react-query";

// Redefining types locally to ensure zero import mismatch issues
export type Decision = "SHORTLIST" | "CONSIDER" | "REJECT";
export type MatchLevel = "LOW" | "MEDIUM" | "HIGH";

export interface ScreeningResult {
  match_score: number;
  decision: Decision;
  summary: string;
  job_requirements: {
    required_skills: string[];
    preferred_skills: string[];
    experience_level: string;
    education: string;
  };
  candidate_profile: {
    skills: string[];
    experience_years: number;
    education: string;
    projects: string[];
  };
  analysis: {
    matched_skills: string[];
    missing_skills: string[];
    experience_match: MatchLevel;
    education_match: MatchLevel;
  };
  recommendations: string[];
}

export interface ScreeningRequest {
  jobDescription: string;
  candidateCV: string;
}

export function useScreenResume() {
  return useMutation<ScreeningResult, Error, ScreeningRequest>({
    mutationFn: async (data) => {
      const res = await fetch("/api/screen", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        let errorMessage = "Failed to analyze resume";
        try {
          const errorData = await res.json();
          if (errorData.error) errorMessage = errorData.error;
        } catch {
          // Keep default error message
        }
        throw new Error(errorMessage);
      }

      return res.json();
    },
  });
}
