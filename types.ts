export interface AnalysisScores {
  composition: number;
  lighting: number;
  color_grading: number;
  technical_execution: number;
  emotional_impact: number;
}

export interface AnalysisResult {
  scores: AnalysisScores;
  total_score: number;
  critique_title: string;
  critique_body: string;
  strengths: string[];
  weaknesses: string[];
  legendary_quote: string;
  camera_settings_guess: string;
}

export interface ImageFile {
  file: File;
  previewUrl: string;
  base64: string;
}
