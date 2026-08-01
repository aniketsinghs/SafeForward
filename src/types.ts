export type Verdict = 'SAFE' | 'SUSPICIOUS' | 'LIKELY SCAM';

export interface AnalysisResult {
  verdict: Verdict;
  confidence: number;
  red_flags: string[];
  plain_explanation: string;
  safe_action: string;
}

export interface SampleMessage {
  id: string;
  label: string;
  tag: string;
  text: string;
}
