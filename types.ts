
export interface AuditResult {
  nciScore: number;
  scoreRationale: string;
  originalHeadline: string;
  coreFix: string;
  fixRationale: string;
  alternativeUrgency: string;
  alternativeCuriosity: string;
}

export type IconProps = {
  className?: string;
};
